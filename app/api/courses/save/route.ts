import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const data = await request.json()

    const dataDir = join(process.cwd(), 'data')
    const dataPath = join(dataDir, 'course.json')

    // Ensure data directory exists
    await mkdir(dataDir, { recursive: true })

    // Save to JSON file
    await writeFile(dataPath, JSON.stringify(data, null, 2), 'utf-8')

    return NextResponse.json(data)
  } catch (error) {
    console.error('Save error:', error)
    return NextResponse.json(
      { error: 'Failed to save course data' },
      { status: 500 }
    )
  }
}
