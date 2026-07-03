'use client'

import { useState } from 'react'

interface CourseData {
  title?: string
  subtitle?: string
  description?: string
  heroImage?: string
  price?: number
  currency?: string
  ctaButtonText?: string
  features?: string[]
  videos?: Array<{ title: string; youtubeUrl: string }>
  testimonials?: Array<{ text: string; author: string }>
}

export default function AdminPanel({
  initialData,
  onSave,
}: {
  initialData: CourseData | null
  onSave: (data: CourseData) => void
}) {
  const [data, setData] = useState<CourseData>(
    initialData || {
      title: 'Master English Online',
      subtitle: 'Learn English at Your Own Pace',
      description: 'Complete English course with interactive lessons.',
      heroImage: '',
      price: 99,
      currency: 'USD',
      ctaButtonText: 'Enroll Now',
      features: [],
      videos: [],
      testimonials: [],
    }
  )

  const [activeTab, setActiveTab] = useState('main')
  const [newFeature, setNewFeature] = useState('')
  const [newVideo, setNewVideo] = useState({ title: '', youtubeUrl: '' })
  const [newTestimonial, setNewTestimonial] = useState({
    text: '',
    author: '',
  })

  const handleInputChange = (key: string, value: any) => {
    setData((prev) => ({ ...prev, [key]: value }))
  }

  const addFeature = () => {
    if (newFeature.trim()) {
      setData((prev) => ({
        ...prev,
        features: [...(prev.features || []), newFeature],
      }))
      setNewFeature('')
    }
  }

  const removeFeature = (idx: number) => {
    setData((prev) => ({
      ...prev,
      features: prev.features?.filter((_, i) => i !== idx),
    }))
  }

  const addVideo = () => {
    if (newVideo.title.trim() && newVideo.youtubeUrl.trim()) {
      setData((prev) => ({
        ...prev,
        videos: [...(prev.videos || []), newVideo],
      }))
      setNewVideo({ title: '', youtubeUrl: '' })
    }
  }

  const removeVideo = (idx: number) => {
    setData((prev) => ({
      ...prev,
      videos: prev.videos?.filter((_, i) => i !== idx),
    }))
  }

  const addTestimonial = () => {
    if (newTestimonial.text.trim() && newTestimonial.author.trim()) {
      setData((prev) => ({
        ...prev,
        testimonials: [...(prev.testimonials || []), newTestimonial],
      }))
      setNewTestimonial({ text: '', author: '' })
    }
  }

  const removeTestimonial = (idx: number) => {
    setData((prev) => ({
      ...prev,
      testimonials: prev.testimonials?.filter((_, i) => i !== idx),
    }))
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container-custom py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Admin Panel</h1>
          <div className="flex gap-4">
            <a href="/" className="btn-secondary">
              View Landing Page
            </a>
            <button onClick={() => onSave(data)} className="btn-primary">
              Save Changes
            </button>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b">
          {[
            { id: 'main', label: 'Main Content' },
            { id: 'features', label: 'Features' },
            { id: 'videos', label: 'Videos' },
            { id: 'testimonials', label: 'Testimonials' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 font-semibold border-b-2 -mb-px transition-colors ${
                activeTab === tab.id
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-600 border-transparent hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow p-8">
          {/* Main Content Tab */}
          {activeTab === 'main' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Course Title
                </label>
                <input
                  type="text"
                  value={data.title || ''}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={data.subtitle || ''}
                  onChange={(e) => handleInputChange('subtitle', e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Description
                </label>
                <textarea
                  value={data.description || ''}
                  onChange={(e) =>
                    handleInputChange('description', e.target.value)
                  }
                  rows={4}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Hero Image URL
                </label>
                <input
                  type="text"
                  value={data.heroImage || ''}
                  onChange={(e) =>
                    handleInputChange('heroImage', e.target.value)
                  }
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-2 border rounded-lg"
                />
                {data.heroImage && (
                  <div className="mt-4">
                    <img
                      src={data.heroImage}
                      alt="Hero Preview"
                      className="max-h-64 rounded-lg"
                      onError={(e) => {
                        const img = e.target as HTMLImageElement
                        img.src =
                          'https://via.placeholder.com/800x600?text=Invalid+Image'
                      }}
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Price
                  </label>
                  <input
                    type="number"
                    value={data.price || 0}
                    onChange={(e) =>
                      handleInputChange('price', Number(e.target.value))
                    }
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Currency
                  </label>
                  <input
                    type="text"
                    value={data.currency || 'USD'}
                    onChange={(e) =>
                      handleInputChange('currency', e.target.value)
                    }
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  CTA Button Text
                </label>
                <input
                  type="text"
                  value={data.ctaButtonText || ''}
                  onChange={(e) =>
                    handleInputChange('ctaButtonText', e.target.value)
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
            </div>
          )}

          {/* Features Tab */}
          {activeTab === 'features' && (
            <div className="space-y-6">
              <div className="flex gap-4">
                <input
                  type="text"
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  placeholder="Add a new feature"
                  className="flex-1 px-4 py-2 border rounded-lg"
                  onKeyPress={(e) => e.key === 'Enter' && addFeature()}
                />
                <button onClick={addFeature} className="btn-primary">
                  Add Feature
                </button>
              </div>

              <div className="space-y-2">
                {(data.features || []).map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center bg-gray-50 p-4 rounded-lg"
                  >
                    <span className="text-gray-700">{feature}</span>
                    <button
                      onClick={() => removeFeature(idx)}
                      className="text-red-600 hover:text-red-700 font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Videos Tab */}
          {activeTab === 'videos' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <input
                  type="text"
                  value={newVideo.title}
                  onChange={(e) =>
                    setNewVideo({ ...newVideo, title: e.target.value })
                  }
                  placeholder="Video title"
                  className="w-full px-4 py-2 border rounded-lg"
                />
                <input
                  type="text"
                  value={newVideo.youtubeUrl}
                  onChange={(e) =>
                    setNewVideo({ ...newVideo, youtubeUrl: e.target.value })
                  }
                  placeholder="YouTube URL (e.g., https://www.youtube.com/watch?v=dQw4w9WgXcQ)"
                  className="w-full px-4 py-2 border rounded-lg"
                />
                <button onClick={addVideo} className="btn-primary w-full">
                  Add Video
                </button>
              </div>

              <div className="space-y-4">
                {(data.videos || []).map((video, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {video.title}
                        </h4>
                        <p className="text-sm text-gray-500 break-all">
                          {video.youtubeUrl}
                        </p>
                      </div>
                      <button
                        onClick={() => removeVideo(idx)}
                        className="text-red-600 hover:text-red-700 font-semibold"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Testimonials Tab */}
          {activeTab === 'testimonials' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <textarea
                  value={newTestimonial.text}
                  onChange={(e) =>
                    setNewTestimonial({ ...newTestimonial, text: e.target.value })
                  }
                  placeholder="Testimonial text"
                  rows={3}
                  className="w-full px-4 py-2 border rounded-lg"
                />
                <input
                  type="text"
                  value={newTestimonial.author}
                  onChange={(e) =>
                    setNewTestimonial({
                      ...newTestimonial,
                      author: e.target.value,
                    })
                  }
                  placeholder="Author name"
                  className="w-full px-4 py-2 border rounded-lg"
                />
                <button
                  onClick={addTestimonial}
                  className="btn-primary w-full"
                >
                  Add Testimonial
                </button>
              </div>

              <div className="space-y-4">
                {(data.testimonials || []).map((testimonial, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <p className="text-gray-700 mb-2">
                          "{testimonial.text}"
                        </p>
                        <p className="font-semibold text-gray-900">
                          — {testimonial.author}
                        </p>
                      </div>
                      <button
                        onClick={() => removeTestimonial(idx)}
                        className="text-red-600 hover:text-red-700 font-semibold ml-4"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
