import { NextRequest, NextResponse } from 'next/server'
import { transactionEngine } from '@/lib/transaction-engine'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { from, to, amount, token = 'AXC' } = body

    if (!from || !to || !amount) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const tx = await transactionEngine.transfer(from, to, amount, token)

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
