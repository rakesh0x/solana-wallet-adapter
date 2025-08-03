import { useWallet, useConnection } from "@solana/wallet-adapter-react"

export function Airdrop() {
    const wallets = useWallet();
    const { connection } = useConnection()

    async function sendairdroptouser() {
        if (wallets.publicKey && connection != null) {
        const airdropInput = document.getElementById("airdropamount") as HTMLInputElement | null;
        if (!airdropInput) {
            alert("Airdrop amount input not found");
            return;
        }
        const airdropamouts = Number(airdropInput.value);
        await connection.requestAirdrop(wallets.publicKey, airdropamouts * 100000000);
        alert("airdoped sol")
        }
    }

    return (
        <div>    
            hi mrs this is your public key {wallets.publicKey ? wallets.publicKey.toString() : "Not connected"}
                <input id="airdropamount" type="text" placeholder="Add your amount"></input>
                <button onClick={sendairdroptouser}>Send the amount</button>
        </div>
    )
}