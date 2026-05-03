'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import { BookingModal } from '@/components/ui/BookingModal'
import { 
  Star, 
  MapPin, 
  Clock, 
  MessageCircle,
  Calendar,
  Heart,
  Verified,
  Award,
  Users,
  BookOpen,
  ChevronLeft,
  Share,
  Flag
} from 'lucide-react'

// Mock tutor data - in real app, this would come from API
const mockTutor = {
  id: '1',
  name: 'John Smith',
  avatar: null,
  subjects: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'Web Development'],
  rating: 4.9,
  reviewCount: 127,
  hourlyRate: 25,
  location: 'San Francisco, CA',
  availability: 'available' as const,
  bio: 'Full-stack developer with 5+ years of experience teaching web development. I specialize in modern JavaScript frameworks and have helped over 200 students land their first tech jobs.',
  experience: '5+ years',
  responseTime: '~1 hour',
  languages: ['English', 'Spanish'],
  education: 'BS Computer Science, Stanford University',
  certifications: ['AWS Certified Developer', 'Google Cloud Professional'],
  totalStudents: 156,
  totalHours: 890,
  successRate: 95,
  about: `Hi! I'm John, a passionate full-stack developer and educator based in San Francisco. I've been coding for over 8 years and teaching for 5 years.

I believe in hands-on learning and real-world projects. My teaching style focuses on:
• Building practical projects that you can add to your portfolio
• Understanding concepts deeply rather than memorizing syntax
• Debugging skills and problem-solving approaches
• Industry best practices and modern development workflows

Whether you're a complete beginner or looking to advance your skills, I'll tailor our sessions to your specific goals and learning pace.`,
  reviews: [
    {
      id: '1',
      studentName: 'Sarah Chen',
      rating: 5,
      date: '2024-10-15',
      comment: 'John is an amazing tutor! He helped me understand React concepts that I was struggling with for weeks. His explanations are clear and he provides great real-world examples.'
    },
    {
      id: '2',
      studentName: 'Mike Rodriguez',
      rating: 5,
      date: '2024-10-10',
      comment: 'Excellent teacher. Very patient and knowledgeable. Helped me debug a complex Node.js application and taught me best practices along the way.'
    },
    {
      id: '3',
      studentName: 'Emily Johnson',
      rating: 4,
      date: '2024-10-05',
      comment: 'Great session! John helped me prepare for my technical interview. His mock interviews were very helpful and I got the job!'
    }
  ],
  availability_schedule: {
    monday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    tuesday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
    wednesday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    thursday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
    friday: ['09:00', '10:00', '11:00'],
    saturday: ['10:00', '11:00', '14:00', '15:00'],
    sunday: []
  }
}

export default function TutorProfilePage() {
  const params = useParams()
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('about')

  const tutor = mockTutor // In real app, fetch by params.id

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20 lg:pb-8">
        {/* Back Button */}
        <button className="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors">
          <ChevronLeft className="h-5 w-5 mr-1" />
          Back to search
        </button>

        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Header */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start space-x-4">
                  <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center">
                    {tutor.avatar ? (
                      <img 
                        src={tutor.avatar} 
                        alt={tutor.name}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-white text-2xl font-medium">
                        {tutor.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {tutor.name}
                      </h1>
                      <Verified className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    
                    <div className="flex items-center space-x-4 mb-3">
                      <div className="flex items-center space-x-1">
                        <Star className="h-5 w-5 text-yellow-400 fill-current" />
                        <span className="font-medium text-gray-900 dark:text-white">{tutor.rating}</span>
                        <span className="text-gray-600 dark:text-gray-400">({tutor.reviewCount} reviews)</span>
                      </div>
                      
                      <div className="flex items-center text-gray-600 dark:text-gray-400">
                        <MapPin className="h-4 w-4 mr-1" />
                        {tutor.location}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        Responds {tutor.responseTime}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {tutor.totalStudents} students
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                  <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                    <Heart className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                    <Share className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                    <Flag className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Subjects */}
              <div className="mt-6">
                <div className="flex flex-wrap gap-2">
                  {tutor.subjects.map((subject, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300 text-sm rounded-full"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {tutor.totalHours}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Hours Taught
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {tutor.successRate}%
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Success Rate
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {tutor.experience}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Experience
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
              <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="flex space-x-8 px-6">
                  {[
                    { id: 'about', label: 'About' },
                    { id: 'reviews', label: 'Reviews' },
                    { id: 'availability', label: 'Availability' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                        activeTab === tab.id
                          ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                          : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {activeTab === 'about' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        About Me
                      </h3>
                      <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                        {tutor.about}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        Education & Certifications
                      </h3>
                      <div className="space-y-2">
                        <div className="flex items-center">
                          <Award className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-2" />
                          <span className="text-gray-700 dark:text-gray-300">{tutor.education}</span>
                        </div>
                        {tutor.certifications.map((cert, index) => (
                          <div key={index} className="flex items-center">
                            <Award className="h-5 w-5 text-secondary-600 dark:text-secondary-400 mr-2" />
                            <span className="text-gray-700 dark:text-gray-300">{cert}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        Languages
                      </h3>
                      <div className="flex space-x-2">
                        {tutor.languages.map((lang, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                          >
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    {tutor.reviews.map((review) => (
                      <div key={review.id} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-b-0">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-medium text-gray-900 dark:text-white">
                              {review.studentName}
                            </h4>
                            <div className="flex items-center space-x-2 mt-1">
                              <div className="flex items-center">
                                {[...Array(review.rating)].map((_, i) => (
                                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                                ))}
                              </div>
                              <span className="text-sm text-gray-500 dark:text-gray-400">
                                {new Date(review.date).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">
                          {review.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'availability' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Weekly Schedule
                    </h3>
                    <div className="space-y-3">
                      {Object.entries(tutor.availability_schedule).map(([day, slots]) => (
                        <div key={day} className="flex items-center">
                          <div className="w-24 text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                            {day}
                          </div>
                          <div className="flex-1">
                            {slots.length > 0 ? (
                              <div className="flex flex-wrap gap-2">
                                {slots.map((slot, index) => (
                                  <span
                                    key={index}
                                    className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs rounded"
                                  >
                                    {slot}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <span className="text-sm text-gray-500 dark:text-gray-400">
                                Not available
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 mt-6 lg:mt-0">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 sticky top-24">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  ${tutor.hourlyRate}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  per hour
                </div>
                <span className="inline-block mt-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-sm rounded-full">
                  Available now
                </span>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 transition-colors font-medium flex items-center justify-center space-x-2"
                >
                  <Calendar className="h-5 w-5" />
                  <span>Book Session</span>
                </button>

                <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white py-3 px-4 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium flex items-center justify-center space-x-2">
                  <MessageCircle className="h-5 w-5" />
                  <span>Send Message</span>
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                  Quick Facts
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Response time:</span>
                    <span className="text-gray-900 dark:text-white">{tutor.responseTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Total students:</span>
                    <span className="text-gray-900 dark:text-white">{tutor.totalStudents}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Success rate:</span>
                    <span className="text-gray-900 dark:text-white">{tutor.successRate}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <MobileBottomNav />
      
      {isBookingModalOpen && (
        <BookingModal
          tutor={tutor}
          onClose={() => setIsBookingModalOpen(false)}
        />
      )}
    </div>
  )
}
