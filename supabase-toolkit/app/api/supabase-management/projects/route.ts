import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const managementApiKey = process.env.SUPABASE_MANAGEMENT_API_KEY

    if (!managementApiKey) {
      return NextResponse.json(
        { error: 'Supabase Management API key not configured' },
        { status: 500 }
      )
    }

    const response = await fetch('https://api.supabase.com/v1/projects', {
      headers: {
        'Authorization': `Bearer ${managementApiKey}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`Supabase API responded with status: ${response.status}`)
    }

    const projects = await response.json()
    return NextResponse.json(projects)
  } catch (error) {
    console.error('Error fetching Supabase projects:', error)
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}
