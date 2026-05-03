# 🎓 Peer Tutors Platform

A modern, responsive peer-to-peer tutoring and skill-sharing platform built with Next.js, TypeScript, and Tailwind CSS.

## ✨ Features

### 📱 Mobile-First Design
- **Native App Experience**: Touch-friendly interface with bottom navigation
- **Responsive Layout**: Seamless adaptation from mobile to desktop
- **Material Design**: Clean, modern UI components with smooth animations

### 👥 User Management
- **Dual Roles**: Users can be students, tutors, or both
- **Profile Management**: Comprehensive profiles with skills, experience, and availability
- **Authentication**: Secure login/signup with session management

### 🔍 Smart Discovery
- **Advanced Search**: Find tutors by subject, price, rating, and availability
- **Filtering**: Multiple filter options for precise tutor matching
- **Recommendations**: AI-powered tutor suggestions

### 📅 Session Management
- **Calendar Integration**: Visual availability and booking system
- **Real-time Booking**: Instant session confirmation
- **Automated Reminders**: Email/SMS notifications for upcoming sessions

### 💬 Communication
- **In-app Messaging**: Secure chat between students and tutors
- **Video Integration**: Seamless video conferencing for online sessions
- **File Sharing**: Document and resource sharing capabilities

### 💳 Payment System
- **Secure Payments**: Stripe integration for safe transactions
- **Wallet System**: Pre-loaded credits and automated billing
- **Payout Management**: Automated tutor payments

### ⭐ Reviews & Ratings
- **Student Feedback**: Comprehensive rating and review system
- **Tutor Responses**: Ability for tutors to respond to reviews
- **Quality Control**: Moderation tools for maintaining platform quality

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd peer-tutors
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Update the following variables in `.env.local`:
   - `DATABASE_URL`: Your database connection string
   - `NEXTAUTH_SECRET`: Random secret for NextAuth
   - `STRIPE_SECRET_KEY`: Your Stripe secret key
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: Your Stripe publishable key

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Headless UI + Custom Components
- **Icons**: Lucide React
- **Authentication**: NextAuth.js
- **Database**: Prisma ORM
- **Payments**: Stripe
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod validation

## 📱 Responsive Design

### Mobile (< 1024px)
- Bottom navigation bar with 4 main tabs
- Touch-optimized interface
- Native app-like experience
- Swipe gestures and animations

### Desktop (≥ 1024px)
- Professional website layout
- Sidebar navigation for dashboards
- Advanced filtering and search
- Multi-column layouts

## 🎨 Design System

### Colors
- **Primary**: Blue palette for main actions
- **Secondary**: Gray palette for text and backgrounds
- **Success**: Green for positive actions
- **Warning**: Yellow for cautions
- **Error**: Red for errors

### Typography
- **Font**: Inter (Google Fonts)
- **Scales**: Responsive typography with proper hierarchy

### Components
- Consistent spacing and sizing
- Smooth animations and transitions
- Dark/Light mode support
- Accessibility-first design

## 📂 Project Structure

```
src/
├── app/                    # Next.js app router pages
├── components/
│   ├── layout/            # Layout components (Header, Footer, etc.)
│   ├── sections/          # Page sections (Hero, Features, etc.)
│   ├── ui/                # Reusable UI components
│   └── providers/         # Context providers
├── lib/                   # Utility functions and configurations
├── types/                 # TypeScript type definitions
└── utils/                 # Helper functions
```

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler

### Code Style
- ESLint + Prettier for code formatting
- Conventional commits for git messages
- TypeScript strict mode enabled

## 🚀 Deployment

The application is optimized for deployment on:
- **Vercel** (recommended)
- **Netlify**
- **AWS Amplify**
- **Docker containers**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Lucide for the beautiful icons
- All contributors and testers
