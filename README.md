# Journal App - Frontend

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

A modern, enterprise-ready React 19 frontend application for personal journaling built with Next.js 15. Features a beautiful, responsive interface with dark/light themes, JWT authentication, and comprehensive journal management capabilities.

## Start journaling: [journal-ankit.vercel.app](https://journal-ankit.vercel.app/)

![Landing Page](main_page.png)

## 🌟 About

The Journal App Frontend is a sophisticated web application designed for personal reflection and journaling. Built with cutting-edge technologies, it provides users with an intuitive platform to document their thoughts, track moods, and organize their personal growth journey. The application emphasizes user experience with modern design patterns and seamless interactions.

## ✨ Key Features

### 🎨 Modern User Interface
- **Dark/Light Theme Support** - Automatic system preference detection with manual toggle
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Beautiful Components** - Built with Shadcn/UI for consistent, accessible design
- **Smooth Animations** - Enhanced user experience with fluid transitions

### 🔐 Secure Authentication
- **JWT-Based Authentication** - Secure, stateless authentication system
- **Persistent Sessions** - Stay logged in across browser sessions
- **Protected Routes** - Role-based access control for sensitive areas
- **Password Security** - Industry-standard security practices

### 📝 Journal Management
- **Rich Text Editor** - Create and edit journal entries with formatting options
- **Mood Tracking** - Log and visualize emotional patterns over time
- **Search & Filter** - Quickly find entries by date, mood, or content
- **CRUD Operations** - Full control over your journal entries

### 👨‍💼 Administrative Tools
- **User Management** - Comprehensive admin panel for user oversight
- **System Analytics** - Track usage patterns and application health
- **Cache Management** - Optimize performance with intelligent caching

## 🛠 Technology Stack

### Frontend Framework
- **React 19** - Latest React features with automatic optimizations
- **Next.js 15** - Full-stack framework with App Router architecture
- **TypeScript** - Type-safe JavaScript for enhanced developer experience

### Styling & UI
- **Tailwind CSS** - Utility-first CSS framework for rapid development
- **Shadcn/UI** - High-quality, accessible component library
- **Lucide React** - Beautiful, customizable SVG icons

### State & Form Management
- **Zustand** - Lightweight state management solution
- **React Hook Form** - Performant forms with easy validation
- **Zod** - TypeScript-first schema validation

### Developer Experience
- **ESLint** - Code linting for consistent code quality
- **Prettier** - Code formatting for consistent style
- **Sonner** - Toast notifications with beautiful animations

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ and npm/yarn
- **Modern Web Browser** with JavaScript enabled

### Installation

1. **Clone the repository**:
```bash
git clone <repository-url>
cd journalApp-frontend
```

2. **Install dependencies**:
```bash
npm install
```

3. **Configure environment**:
```bash
cp .env.example .env.local
```

4. **Update environment variables** in `.env.local`:
```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secure-secret-key
NEXT_PUBLIC_API_URL=https://your-backend-api-url.com
```

### Development Server

Start the development server:
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the application.

### Production Build

Build and start the production server:
```bash
npm run build
npm start
```

### Additional Commands

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Code formatting
npm run format
```

## 🌐 Backend Integration

The frontend is designed to work with a RESTful API backend. The application includes:

- **Dynamic API Configuration** - Easily configurable backend endpoints
- **Error Handling** - Comprehensive error management with user-friendly messages  
- **Loading States** - Smooth loading indicators for better user experience
- **Mock API Support** - Development-friendly mock API for offline development

### API Endpoints
The application expects the following backend endpoints:
- `POST /auth/login` - User authentication
- `GET /journals` - Retrieve user journals
- `POST /journals` - Create new journal entry
- `PUT /journals/:id` - Update existing journal
- `DELETE /journals/:id` - Delete journal entry

## 🚀 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

1. **One-click deployment** - Click the deploy button above
2. **Configure environment variables** in the Vercel dashboard
3. **Automatic deployments** on every git push

#### Manual Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables
vercel env add NEXTAUTH_SECRET
vercel env add NEXT_PUBLIC_API_URL
```

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXTAUTH_URL` | Application base URL | Yes | `https://your-app.vercel.app` |
| `NEXTAUTH_SECRET` | Secret key for JWT signing | Yes | `your-secure-256-bit-secret` |
| `NEXT_PUBLIC_API_URL` | Backend API endpoint | Yes | `https://api.yourbackend.com` |

### Configuration Files

- **`next.config.ts`** - Next.js configuration
- **`tailwind.config.js`** - Tailwind CSS customization  
- **`components.json`** - Shadcn/UI component configuration
- **`.env.local`** - Environment variables (not committed)

## 📁 Project Architecture

```
frontend/
├── 📁 app/                    # Next.js 15 App Router
│   ├── (auth)/               # Authentication routes
│   │   ├── login/           # Login page
│   │   └── register/        # Registration page
│   ├── dashboard/            # Main dashboard
│   ├── journals/             # Journal management
│   │   ├── create/          # Create journal entry
│   │   └── [id]/           # Edit journal entry
│   ├── admin/               # Administrative panel
│   │   ├── users/          # User management
│   │   └── analytics/      # System analytics
│   └── profile/             # User profile settings
├── 📁 components/            # Reusable UI components
│   ├── auth/                # Authentication components
│   ├── journal/             # Journal-specific components
│   ├── layout/              # Layout components
│   ├── ui/                  # Shadcn/UI components
│   └── forms/               # Form components
├── 📁 lib/                   # Utilities and configurations
│   ├── api.ts              # API client configuration
│   ├── auth-store.ts       # Authentication state management
│   ├── mock-api.ts         # Mock API for development
│   ├── utils.ts            # Helper utilities
│   └── validations.ts      # Form validation schemas
├── 📁 public/               # Static assets
│   ├── icons/              # Application icons
│   └── images/             # Static images
├── 📁 styles/               # Global styles
└── 📁 types/                # TypeScript type definitions
```

## 🎯 Core Functionality

### Authentication System
- **JWT Token Management** - Secure token storage and refresh handling
- **Route Protection** - Automatic redirection for unauthenticated users
- **Role-Based Access** - Different permission levels for users and administrators
- **Session Persistence** - Remember login state across browser sessions

### Journal Features
- **Rich Content Creation** - Advanced text editor with formatting options
- **Mood Tracking** - Emotional state logging with visual indicators
- **Search Capabilities** - Full-text search across journal entries
- **Filter Options** - Sort by date, mood, tags, or custom criteria
- **Export Functionality** - Download journals in various formats

### User Experience
- **Theme Customization** - Dark/light mode with system preference detection
- **Responsive Design** - Seamless experience across all device sizes
- **Loading States** - Smooth loading indicators and skeleton screens
- **Error Handling** - Graceful error management with recovery options
- **Offline Support** - Basic functionality available without internet

### Administrative Dashboard
- **User Management** - View, edit, and manage user accounts
- **System Monitoring** - Real-time application health and usage metrics
- **Content Moderation** - Review and manage user-generated content
- **Analytics** - Detailed insights into application usage patterns

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

### Getting Started
1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/ankitT20/journalApp-frontend.git
   ```
3. **Create a feature branch**:
   ```bash
   git checkout -b feature/amazing-feature
   ```

### Development Guidelines
- Follow the existing code style and conventions
- Write clear, descriptive commit messages
- Add tests for new functionality
- Update documentation as needed
- Ensure all tests pass before submitting

### Pull Request Process
1. **Update dependencies** if needed: `npm install`
2. **Run tests**: `npm test`
3. **Build the project**: `npm run build`
4. **Commit your changes**:
   ```bash
   git commit -m 'feat: add amazing feature'
   ```
5. **Push to your branch**:
   ```bash
   git push origin feature/amazing-feature
   ```
6. **Open a Pull Request** with a clear description

### Code of Conduct
Please be respectful and constructive in all interactions. We're committed to providing a welcoming environment for all contributors.

## 📊 Performance & Optimization

- **Next.js Optimizations** - Automatic code splitting and image optimization
- **Bundle Analysis** - Regular monitoring of bundle size and performance
- **Lazy Loading** - Components and routes loaded on demand
- **Caching Strategy** - Intelligent caching for improved load times
- **SEO Optimization** - Proper meta tags and structured data

## 🔒 Security

- **Input Sanitization** - All user inputs are properly validated and sanitized
- **XSS Protection** - Built-in protection against cross-site scripting
- **CSRF Protection** - Cross-site request forgery prevention
- **Secure Headers** - Security headers configured via Next.js
- **Environment Variables** - Sensitive data kept in environment variables

## 🐛 Troubleshooting

### Common Issues

**Build Errors**
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**Environment Variables Not Loading**
- Ensure `.env.local` exists and is not committed to git
- Restart the development server after changing environment variables
- Verify variable names start with `NEXT_PUBLIC_` for client-side access

**Authentication Issues**
- Check that `NEXTAUTH_SECRET` is set and is a secure random string
- Verify `NEXTAUTH_URL` matches your deployment URL
- Ensure the backend API is accessible and CORS is configured

## 📞 Support

For questions, bug reports, or feature requests:

- **Issues**: [GitHub Issues](https://github.com/ankitT20/journalApp-frontend/issues)
- **Discussions**: [GitHub Discussions](https://github.com/ankitT20/journalApp-frontend/discussions)  
- **Documentation**: [Wiki](https://github.com/ankitT20/journalApp-frontend/wiki)

## 📜 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** - For the incredible React framework
- **Vercel** - For seamless deployment and hosting
- **Shadcn/UI** - For the beautiful component library  
- **Tailwind CSS** - For the utility-first CSS framework
- **All Contributors** - For making this project better

---

<p align="center">
  <strong>Built with ❤️ for digital journaling enthusiasts</strong>
</p>

<p align="center">
  <a href="#-about">About</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-deployment">Deployment</a> •
  <a href="#-contributing">Contributing</a> •
  <a href="#-support">Support</a>
</p>
