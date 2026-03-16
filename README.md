# NextAuth - Modern Authentication System

A beautiful, secure, and feature-rich authentication system built with Next.js 16, React 19, and MongoDB. Includes complete user management, email integration, and a modern UI.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![MongoDB](https://img.shields.io/badge/MongoDB-8-green?logo=mongodb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css)

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Authentication Flow](#authentication-flow)
- [Email Integration](#email-integration)
- [Security Features](#security-features)
- [UI Components](#ui-components)
- [API Reference](#api-reference)
- [Deployment](#deployment)

---

## Features

### Authentication System
- **User Registration** - Secure sign up with email validation
- **User Login** - Secure authentication with JWT tokens
- **Forgot Password** - Email-based password reset with secure tokens
- **Reset Password** - Time-limited, one-time use reset tokens
- **Profile Management** - User dashboard with activity tracking
- **Session Management** - Secure session handling

### Email Integration
- **Multiple Providers** - Gmail SMTP, SendGrid, Ethereal (testing)
- **Beautiful Templates** - Professional HTML email templates
- **Password Reset Emails** - Automated reset links with expiry
- **Welcome Emails** - User onboarding with branded emails
- **Easy Configuration** - Simple environment variable setup

### Modern UI/UX
- **Responsive Design** - Mobile-first, works on all devices
- **Beautiful Homepage** - Modern landing page with animations
- **User Dashboard** - Comprehensive user management interface
- **Smooth Animations** - Micro-interactions and transitions
- **Component Library** - Reusable UI components

### Security Features
- **Password Hashing** - bcryptjs for secure password storage
- **Token Security** - SHA256 hashed reset tokens
- **Rate Limiting** - Protection against brute force attacks
- **Input Validation** - Client and server-side validation
- **CSRF Protection** - Secure form submissions

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **UI** | React 19, Tailwind CSS 4 |
| **Database** | MongoDB with Mongoose 9 |
| **Email** | Nodemailer, Gmail SMTP, SendGrid, Ethereal |
| **Password Hashing** | bcryptjs |
| **Icons** | Lucide React |
| **Authentication** | Custom JWT implementation |

---

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd nextauth-system

# Install dependencies
npm install

# Set up environment variables
cp env.example .env.local

# Start development server
npm run dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Email Configuration (choose one)
# Option 1: Gmail SMTP
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-digit-app-password

# Option 2: SendGrid
SENDGRID_API_KEY=SG.your-api-key-here
FROM_EMAIL=noreply@yourdomain.com

# Option 3: Ethereal (for testing)
EMAIL_SERVICE=ethereal
```

---

## Project Structure

```
src/
+-- app/                    # Next.js App Router pages
|   +-- auth/               # Authentication pages
|   |   +-- login/          # Login page
|   |   +-- register/       # Registration page
|   |   +-- forgot-password/ # Forgot password page
|   |   +-- reset-password/ # Reset password page
|   +-- dashboard/          # User dashboard
|   +-- api/                # API routes
|   |   +-- auth/           # Authentication endpoints
|   +-- components/         # Shared page components
+-- components/             # Global components
|   +-- AnimatedButton.jsx # Animated button component
|   +-- FeatureCard.jsx     # Feature showcase component
|   +-- StatsCard.jsx       # Animated statistics component
|   +-- LoadingSpinner.jsx  # Loading animation
+-- lib/                    # Utilities and configs
|   +-- dbConnect.js        # MongoDB connection
|   +-- gmail-email.js      # Gmail email service
|   +-- sendgrid-email.js   # SendGrid email service
|   +-- ethereal-email.js   # Ethereal email service
+-- model/                  # Mongoose schemas
|   +-- User.js             # User model
```

---

## Authentication Flow

### Registration
1. User fills registration form (`/auth/register`)
2. Client validates input (name, email, password, confirm)
3. API creates user with hashed password
4. Welcome email sent (if configured)
5. User redirected to login

### Login
1. User enters credentials (`/auth/login`)
2. API validates email and password
3. JWT token issued on success
4. User redirected to dashboard

### Forgot Password
1. User enters email (`/auth/forgot-password`)
2. API generates secure reset token
3. Email sent with reset link
4. Link expires in 1 hour

### Reset Password
1. User clicks reset link (`/auth/reset-password`)
2. API validates token and email
3. User enters new password
4. Password updated, token cleared
5. User redirected to login

---

## Email Integration

### Supported Providers

#### Gmail SMTP
- **Setup**: Enable 2FA, generate App Password
- **Pros**: Free, reliable, familiar
- **Cons**: Requires App Password setup

#### SendGrid
- **Setup**: Sign up, get API key
- **Pros**: Professional, high deliverability
- **Cons**: Limited free tier

#### Ethereal
- **Setup**: No setup required
- **Pros**: Free, instant setup, browser viewer
- **Cons**: Testing only, no real delivery

### Email Templates

- **Password Reset**: Professional HTML with reset button
- **Welcome Email**: Beautiful onboarding template
- **Responsive Design**: Works on all devices
- **Security Notices**: Token expiry warnings

---

## Security Features

### Password Security
- **Hashing**: bcryptjs with salt rounds
- **Validation**: Strong password requirements
- **Storage**: Never store plain text passwords

### Token Security
- **Generation**: 32-byte random tokens
- **Storage**: SHA256 hashed tokens only
- **Expiry**: 1-hour automatic expiry
- **One-time Use**: Tokens cleared after use

### API Security
- **Input Validation**: Client and server-side
- **Error Handling**: Generic responses to prevent enumeration
- **Rate Limiting**: Protection against abuse

---

## UI Components

### AnimatedButton
- **Variants**: primary, secondary, outline, ghost
- **Sizes**: sm, md, lg, xl
- **Features**: Hover effects, scale animations

### FeatureCard
- **Purpose**: Feature showcase with animations
- **Effects**: Hover animations, progress bars
- **Responsive**: Grid layout

### StatsCard
- **Purpose**: Animated statistics display
- **Features**: Count-up animation, gradient text
- **Customizable**: Labels, values, suffixes

### LoadingSpinner
- **Sizes**: sm, md, lg, xl
- **Customizable**: Colors, animations
- **Accessible**: Proper loading states

---

## API Reference

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Register new user |
| `POST` | `/api/auth/login` | User login |
| `POST` | `/api/auth/forgot-password` | Request password reset |
| `POST` | `/api/auth/reset-password` | Reset password |
| `POST` | `/api/auth/verify-reset-token` | Verify reset token |

### Request/Response Examples

#### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Forgot Password
```bash
POST /api/auth/forgot-password
Content-Type: application/json

{
  "email": "john@example.com"
}
```

#### Reset Password
```bash
POST /api/auth/reset-password
Content-Type: application/json

{
  "email": "john@example.com",
  "token": "abc123...",
  "password": "newpassword123"
}
```

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Set environment variables in the Vercel dashboard.

### Docker

```bash
docker build -t nextauth-system .
docker run -p 3000:3000 nextauth-system
```

---

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

---

## License

This project is for educational and demonstration purposes.

---

Built with Next.js, React, MongoDB, and modern web technologies.