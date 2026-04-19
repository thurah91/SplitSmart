import 'server-only'
import pool from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { NextResponse } from 'next/server'

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const [groups] = await pool.query(`
    SELECT g.id, g.name, g.created_at,
           COUNT(DISTINCT e.id) AS expense_count
    FROM groups_table g
    JOIN group_members gm ON gm.group_id = g.id
    JOIN users u ON u.id = gm.user_id
    LEFT JOIN expenses e ON e.group_id = g.id
    WHERE u.email = ?
    GROUP BY g.id, g.name, g.created_at
    ORDER BY g.created_at DESC
  `, [session.user.email])

  return NextResponse.json(groups)
}

export async function POST(req) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { name, memberEmails } = await req.json()

  const groupId = crypto.randomUUID()
  await pool.query(
    'INSERT INTO groups_table (id, name) VALUES (?, ?)', [groupId, name]
  )

  const [users] = await pool.query(
    'SELECT id FROM users WHERE email IN (?)', [memberEmails]
  )

  for (const user of users) {
    await pool.query(
      'INSERT IGNORE INTO group_members (id, user_id, group_id) VALUES (?, ?, ?)',
      [crypto.randomUUID(), user.id, groupId]
    )
  }

  return NextResponse.json({ id: groupId, name })
}