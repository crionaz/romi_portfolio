import { NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function GET() {
  try {
    const client = await pool.connect()
    const result = await client.query('SELECT * FROM photography ORDER BY taken_date DESC')
    client.release()
    
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error('Error fetching photography:', error)
    return NextResponse.json({ error: 'Failed to fetch photography' }, { status: 500 })
  }
}
