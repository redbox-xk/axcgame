import { NextRequest, NextResponse } from 'next/server'
import { transactionEngine } from '@/lib/transaction-engine'

export async function GET(request: NextRequest) {
  try {
    const address = request.nextUrl.searchParams.get('address')

    if (!address) {
      return NextResponse.json({ error: 'Missing address parameter' }, { status: 400 })
    }

    const balance = transactionEngine.getBalance(address)

    if (!balance) {
      return NextResponse.json(
        {
          address,
          balance: {
            AXC: 0,
            BTC: 0,
            ETH: 0,
            USDC: 0,
            SOL: 0,
            total: 0,
          },
        },
        { status: 200 }
      )
    }

    const total = Object.values(balance).reduce((sum, val) => (typeof val === 'number' ? sum + val : sum), 0)

    return NextResponse.json(
      {
        address,
        balance: {
          ...balance,
          total,
        },
        timestamp: Date.now(),
      },
      { status: 200 }
    )
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
