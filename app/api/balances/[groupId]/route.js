import 'server-only'
import pool from '@/lib/db'
import { calculateBalances } from '@/lib/balanceCalc'
import { NextResponse } from 'next/server'

export async function GET(req, { params }) {
  const { groupId } = await params

  const [members] = await pool.query(`
    SELECT gm.user_id, u.name, u.email
    FROM group_members gm
    JOIN users u ON u.id = gm.user_id
    WHERE gm.group_id = ?
  `, [groupId])

  const [expenses] = await pool.query(
    'SELECT id, paid_by_id, amount FROM expenses WHERE group_id = ?',
    [groupId]
  )

  const expenseIds = expenses.map(e => e.id)
  let splits = []
  if (expenseIds.length > 0) {
    const [rows] = await pool.query(
      'SELECT expense_id, user_id, amount FROM expense_splits WHERE expense_id IN (?)',
      [expenseIds]
    )
    splits = rows
  }

  const [settlements] = await pool.query(
    'SELECT payer_id, receiver_id, amount FROM settlements WHERE group_id = ?',
    [groupId]
  )

  const expensesWithSplits = expenses.map(e => ({
    ...e,
    splits: splits.filter(s => s.expense_id === e.id),
  }))

  const balances = calculateBalances(expensesWithSplits, settlements, members)
  return NextResponse.json({ balances, members })
}