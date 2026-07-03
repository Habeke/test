'use client'

import Image from 'next/image'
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

export default function LandingPage({ data }: { data: CourseData | null }) {
  const [showBuyModal, setShowBuyModal] = useState(false)

  const course = data || {
    title: 'Master English Online',
    subtitle: 'Learn English at Your Own Pace',
    description: 'Complete English course with interactive lessons and real-world practice.',
    heroImage: '/api/placeholder?w=800&h=600',
    price: 99,
    currency: 'USD',
    ctaButtonText: 'Enroll Now',
    features: ['100+ Lessons', 'Lifetime Access', 'Certificate', '24/7 Support'],
    videos: [],
    testimonials: [],
  }

  const extractYoutubeId = (url: string) => {
    const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com|youtu\.be)\/(?:watch\?v=)?(.{11})/
    const match = url.match(regex)
    return match ? match[1] : null
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container-custom py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">English Course</h1>
          <a
            href="/admin"
            className="text-sm text-gray-600 hover:text-gray-900 px-4 py-2 rounded-lg border border-gray-300 hover:border-gray-400"
          >
            Admin Panel
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container-custom py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-4 text-gray-900">
              {course.title}
            </h2>
            <p className="text-xl text-gray-600 mb-4">{course.subtitle}</p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              {course.description}
            </p>

            {/* Features */}
            {course.features && course.features.length > 0 && (
              <div className="mb-8 grid grid-cols-2 gap-4">
                {course.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start">
                    <span className="text-blue-600 mr-3 text-lg">✓</span>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Price & CTA */}
            <div className="flex items-center gap-6">
              <div>
                <span className="text-4xl font-bold text-gray-900">
                  {course.currency} {course.price}
                </span>
              </div>
              <button
                onClick={() => setShowBuyModal(true)}
                className="btn-primary"
              >
                {course.ctaButtonText || 'Enroll Now'}
              </button>
            </div>
          </div>

          {/* Hero Image */}
          {course.heroImage && (
            <div className="relative h-96">
              <img
                src={course.heroImage}
                alt="Course Hero"
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
            </div>
          )}
        </div>
      </section>

      {/* Videos Section */}
      {course.videos && course.videos.length > 0 && (
        <section className="bg-gray-50 py-16">
          <div className="container-custom">
            <h3 className="text-3xl font-bold mb-12 text-center">
              Course Preview Videos
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {course.videos.map((video, idx) => {
                const youtubeId = extractYoutubeId(video.youtubeUrl)
                return (
                  <div key={idx} className="rounded-lg overflow-hidden shadow-lg">
                    <div className="relative pb-[56.25%] height-0">
                      {youtubeId ? (
                        <iframe
                          className="absolute top-0 left-0 w-full h-full"
                          src={`https://www.youtube.com/embed/${youtubeId}`}
                          title={video.title}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <div className="bg-gray-300 w-full h-full flex items-center justify-center">
                          <span className="text-gray-600">Invalid video URL</span>
                        </div>
                      )}
                    </div>
                    <div className="p-4 bg-white">
                      <h4 className="font-semibold text-gray-900">
                        {video.title}
                      </h4>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      {course.testimonials && course.testimonials.length > 0 && (
        <section className="py-16">
          <div className="container-custom">
            <h3 className="text-3xl font-bold mb-12 text-center">
              What Students Say
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {course.testimonials.map((testimonial, idx) => (
                <div
                  key={idx}
                  className="bg-gray-50 p-8 rounded-lg shadow-md"
                >
                  <p className="text-gray-700 mb-4 italic">
                    "{testimonial.text}"
                  </p>
                  <p className="font-semibold text-gray-900">
                    — {testimonial.author}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container-custom text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Learn?</h3>
          <p className="text-lg mb-8 opacity-90">
            Start your English learning journey today
          </p>
          <button
            onClick={() => setShowBuyModal(true)}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            {course.ctaButtonText || 'Enroll Now'}
          </button>
        </div>
      </section>

      {/* Buy Modal */}
      {showBuyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-4">Enroll in Course</h2>
            <p className="text-gray-600 mb-6">
              Price: <span className="font-bold">{course.currency} {course.price}</span>
            </p>
            <p className="text-gray-600 mb-6 text-sm">
              This is a demo landing page. Set up your payment processor (Stripe, PayPal, etc.) in the admin panel.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowBuyModal(false)}
                className="btn-secondary flex-1"
              >
                Close
              </button>
              <button className="btn-primary flex-1">
                Proceed to Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container-custom text-center">
          <p>© 2024 English Course. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
