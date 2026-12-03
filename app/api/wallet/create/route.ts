import { NextRequest, NextResponse } from 'next/server'
import { walletSystem } from '@/lib/wallet-system'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { password, username, email } = body

    if (!password || password.length < 12) {
      return NextResponse.json({ error: 'Password must be at least 12 characters' }, { status: 400 })
    }

    if (!username || !email) {
      return NextResponse.json({ error: 'Username and email required' }, { status: 400 })
    }

    const wallet = await walletSystem.createWallet(password, username, email)

    const response = {
      success: true,
      wallet: {
        address: wallet.address,
        id: wallet.metadata.id,
        publicKey: wallet.publicKey,
        createdAt: wallet.createdAt,
      },
      privateKeyEncrypted: wallet.encryptedPrivateKey,
      keyDerivation: wallet.keyDerivation,
      message: 'Save your ID and download your encrypted private key securely',
    }

    return NextResponse.json(response, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
