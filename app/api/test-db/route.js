import pool from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS result')
    return NextResponse.json({ connected: true, result: rows[0].result })
  } catch (err) {
    return NextResponse.json({ connected: false, error: err.message }, { status: 500 })
  }
}