import 'server-only'
import pool from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { NextResponse } from 'next/server'

export async function POST(req) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { groupId, payerId, receiverId, amount } = await req.json()

  // Block if the logged-in user is not the payer
  if (payerId !== session.user.id) {
    return NextResponse.json(
      { error: 'You can only settle your own debts' },
      { status: 403 }
    )
  }

  const id = crypto.randomUUID()
  await pool.query(
    'INSERT INTO settlements (id, group_id, payer_id, receiver_id, amount) VALUES (?, ?, ?, ?, ?)',
    [id, groupId, payerId, receiverId, amount]
  )

  return NextResponse.json({ id })
}