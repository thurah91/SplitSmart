import 'server-only'
import pool from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { NextResponse } from 'next/server'

export async function GET(req) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const groupId = searchParams.get('groupId')

  const [expenses] = await pool.query(`
    SELECT e.id, e.description, e.amount, e.created_at,
           u.name AS paid_by_name, u.id AS paid_by_id
    FROM expenses e
    JOIN users u ON u.id = e.paid_by_id
    WHERE e.group_id = ?
    ORDER BY e.created_at DESC
  `, [groupId])

  return NextResponse.json(expenses)
}

export async function POST(req) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { description, amount, groupId, paidById, splits } = await req.json()

  const expenseId = crypto.randomUUID()
  await pool.query(
    'INSERT INTO expenses (id, description, amount, group_id, paid_by_id) VALUES (?, ?, ?, ?, ?)',
    [expenseId, description, amount, groupId, paidById]
  )

  for (const split of splits) {
    await pool.query(
      'INSERT INTO expense_splits (id, expense_id, user_id, amount) VALUES (?, ?, ?, ?)',
      [crypto.randomUUID(), expenseId, split.userId, split.amount]
    )
  }

  return NextResponse.json({ id: expenseId })
}