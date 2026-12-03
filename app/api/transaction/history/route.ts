import { NextRequest, NextResponse } from 'next/server'
import { transactionEngine } from '@/lib/transaction-engine'

export async function GET(request: NextRequest) {
  try {
    const address = request.nextUrl.searchParams.get('address')

    if (!address) {
      return NextResponse.json({ error: 'Missing address parameter' }, { status: 400 })
    }

    const history = transactionEngine.getTransactionHistory(address)

    return NextResponse.json(
      {
        address,
        transactions: history,
        count: history.length,
      },
      { status: 200 }
    )
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
