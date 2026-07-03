import { readFile } from 'fs/promises'
import { join } from 'path'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const dataPath = join(process.cwd(), 'data', 'course.json')
    const fileContent = await readFile(dataPath, 'utf-8')
    const data = JSON.parse(fileContent)
    return NextResponse.json(data)
  } catch (error) {
    // Return default data if file doesn't exist
    return NextResponse.json({
      title: 'Master English Online',
      subtitle: 'Learn English at Your Own Pace',
      description: 'Complete English course with interactive lessons and real-world practice.',
      heroImage: '',
      price: 99,
      currency: 'USD',
      ctaButtonText: 'Enroll Now',
      features: [],
      videos: [],
      testimonials: [],
    })
  }
}
