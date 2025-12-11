import { ethers } from "ethers";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST" });
  }

  try {
    const { to, amount, privateKey } = req.body || {};

    if (!to || !amount || !privateKey) {
      return res.status(400).json({ error: "Missing to/amount/privateKey" });
    }

    const provider = new ethers.JsonRpcProvider("https://testnet-rpc.iopn.tech");
    const wallet = new ethers.Wallet(privateKey, provider);

    const value = ethers.parseEther(amount.toString());

    const tx = await wallet.sendTransaction({ to, value });

    return res.status(200).json({ txHash: tx.hash });
  } catch (e) {
    return res.status(500).json({ error: e.message || String(e) });
  }
}
