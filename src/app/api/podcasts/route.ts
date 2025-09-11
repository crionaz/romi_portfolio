import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Since we don't have a database table for podcasts yet, return empty array
    // This will trigger the fallback data in the component
    return NextResponse.json([])
  } catch (error) {
    console.error('Error fetching podcasts:', error)
    return NextResponse.json({ error: 'Failed to fetch podcasts' }, { status: 500 })
  }
}
