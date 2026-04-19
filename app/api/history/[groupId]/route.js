import 'server-only'
import pool from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { NextResponse } from 'next/server'

export async function GET(req, { params }) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { groupId } = await params

  const [expenses] = await pool.query(`
    SELECT 
      e.id,
      'expense' AS type,
      e.description,
      e.amount,
      e.created_at AS date,
      u.name AS paid_by_name,
      u.id AS paid_by_id,
      NULL AS payer_name,
      NULL AS receiver_name,
      NULL AS payer_id,
      NULL AS receiver_id
    FROM expenses e
    JOIN users u ON u.id = e.paid_by_id
    WHERE e.group_id = ?
  `, [groupId])

  const [settlements] = await pool.query(`
    SELECT
      s.id,
      'settlement' AS type,
      NULL AS description,
      s.amount,
      s.settled_at AS date,
      NULL AS paid_by_name,
      NULL AS paid_by_id,
      p.name AS payer_name,
      r.name AS receiver_name,
      s.payer_id,
      s.receiver_id
    FROM settlements s
    JOIN users p ON p.id = s.payer_id
    JOIN users r ON r.id = s.receiver_id
    WHERE s.group_id = ?
  `, [groupId])

  // Merge and sort by date descending
  const history = [...expenses, ...settlements].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  )

  return NextResponse.json(history)
}