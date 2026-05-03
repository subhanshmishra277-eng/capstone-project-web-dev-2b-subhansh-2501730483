import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { AuthProvider } from '@/components/providers/AuthProvider'
import dynamic from 'next/dynamic';

// Dynamically import the ChatToggleButton to avoid SSR issues
const ChatToggleButton = dynamic(
  () => import('@/components/chatbot/ChatToggleButton'),
  { ssr: false }
)

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Peer Tutors - Learn & Teach Together',
  description: 'A responsive peer-to-peer tutoring and skill-sharing platform connecting students and tutors worldwide.',
  keywords: 'tutoring, education, peer learning, skills, online learning',
  authors: [{ name: 'Peer Tutors Team' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <AuthProvider>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
              {children}
              <ChatToggleButton />
            </div>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
