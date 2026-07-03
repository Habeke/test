'use client'

import { useEffect, useState } from 'react'
import AdminPanel from '../components/AdminPanel'

export default function AdminPage() {
  const [courseData, setCourseData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/courses/get')
        const data = await response.json()
        setCourseData(data)
      } catch (error) {
        console.error('Failed to load course data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleSave = async (updatedData: any) => {
    try {
      const response = await fetch('/api/courses/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData),
      })
      const saved = await response.json()
      setCourseData(saved)
      alert('Course data saved successfully!')
    } catch (error) {
      console.error('Failed to save:', error)
      alert('Failed to save changes')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  return <AdminPanel initialData={courseData} onSave={handleSave} />
}
