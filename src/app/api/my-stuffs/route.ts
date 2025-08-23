import { NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function GET() {
  try {
    const client = await pool.connect()
    const result = await client.query('SELECT * FROM my_stuffs ORDER BY created_at DESC')
    client.release()
    
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error('Error fetching my stuffs:', error)
    return NextResponse.json({ error: 'Failed to fetch my stuffs' }, { status: 500 })
  }
}
