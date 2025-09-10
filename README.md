# Kanban Project Management

A modern Kanban project management web application built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 📋 **Task Management**: Create, organize, and track tasks with drag-and-drop
- 👥 **Team Collaboration**: Real-time collaboration with team members
- 📊 **Analytics**: Track progress and productivity with comprehensive analytics
- 🤖 **AI Assistant**: Intelligent task management with AI integration
- 🔍 **Search & Filter**: Find tasks quickly with powerful search
- 📱 **Responsive Design**: Works seamlessly on all devices
- 🌙 **Dark Mode**: Comfortable viewing in any lighting

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Real-time**: Supabase Realtime
- **AI Integration**: Dify with OpenAI/Claude APIs
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account
- Dify account (for AI features)

### Installation

1. Clone the repository
```bash
git clone https://github.com/your-username/kanban-project-management.git
cd kanban-project-management
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env.local
```

4. Configure your Supabase and Dify settings in `.env.local`

5. Run the development server
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/                 # Next.js App Router
├── components/          # Reusable components
├── lib/                # Utility functions and configurations
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
└── utils/              # Helper utilities
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Contributing

This project is part of a structured development epic. Please refer to the GitHub issues for task assignments and development guidelines.

## License

This project is licensed under the ISC License.