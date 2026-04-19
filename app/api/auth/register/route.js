import pool from '@/lib/db'
import bcrypt from 'bcryptjs'
import { NextResponse } from 'next/server'

export async function POST(req) {
  const { name, email, password } = await req.json()

  const [existing] = await pool.query(
    'SELECT id FROM users WHERE email = ?', [email]
  )
  if (existing.length > 0)
    return NextResponse.json({ error: 'Email already in use' }, { status: 400 })

  const hashed = await bcrypt.hash(password, 10)
  await pool.query(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [name, email, hashed]
  )
  return NextResponse.json({ success: true })
}