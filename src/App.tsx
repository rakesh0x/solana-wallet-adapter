import React,{ FC, useMemo} from 'react'
import { ConnectionProvider,WalletProvider } from "@solana/wallet-adapter-react"
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base'
import { UnsafeBurnerWalletAdapter } from '@solana/wallet-adapter-wallets'
import { WalletModalProvider, WalletDisconnectButton, WalletMultiButton, WalletConnectButton } from '@solana/wallet-adapter-react-ui'
import { clusterApiUrl } from '@solana/web3.js'
import { Airdrop } from './airdrop'
import fs from "fs"

import "@solana/wallet-adapter-react-ui/styles.css"

function App() {
  return (
    <ConnectionProvider endpoint={"https://falling-practical-knowledge.solana-devnet.quiknode.pro/e037c3603ae96c5dea8d686e53f0523d2b26df0f/"}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <WalletMultiButton></WalletMultiButton>
          <WalletDisconnectButton></WalletDisconnectButton>
          <div>
            hi there
          </div>
          <Airdrop></Airdrop>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
   
  )
}

export default App
