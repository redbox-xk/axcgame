import { NextRequest, NextResponse } from 'next/server'
import { transactionEngine } from '@/lib/transaction-engine'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { address, amount, action } = body

    if (!address || !amount) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    let tx
    if (action === 'stake') {
      tx = await transactionEngine.stake(address, amount)
    } else if (action === 'unstake') {
      tx = await transactionEngine.unstake(address, amount)
    } else {
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }

    return NextResponse.json(
      {
        success: true,
        transaction: tx,
      },
      { status: 201 }
    )
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}
