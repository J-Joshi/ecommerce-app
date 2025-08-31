# ShopZone - Your One-Stop Shopping Paradise

## Project Overview

ShopZone is a modern, feature-rich e-commerce platform built with cutting-edge web technologies. This application provides users with a seamless shopping experience, featuring product browsing, secure checkout, and comprehensive order management.

## Features

- **Product Catalog**: Browse through millions of products with advanced filtering and search
- **User Authentication**: Secure user registration and login system
- **Shopping Cart**: Intuitive cart management with real-time updates
- **Order Management**: Track orders and view purchase history
- **Responsive Design**: Mobile-first design that works on all devices
- **Fast Performance**: Optimized for speed and user experience

## Technology Stack

This project is built with modern web technologies:

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and building
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: React Query for server state
- **Backend**: Supabase for database and authentication
- **Routing**: React Router for navigation
- **Forms**: React Hook Form with Zod validation

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or bun package manager

### Installation

1. Clone the repository:
```bash
git clone <YOUR_REPOSITORY_URL>
cd commerceAppMohit
```

2. Install dependencies:
```bash
npm install
# or
bun install
```

3. Set up environment variables:
Create a `.env` file in the root directory and add your Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Start the development server:
```bash
npm run dev
# or
bun dev
```

The application will be available at `http://localhost:8080`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Page components
├── hooks/         # Custom React hooks
├── lib/           # Utility functions and configurations
├── types/         # TypeScript type definitions
└── main.tsx       # Application entry point
```

## Deployment

To deploy this application:

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to your preferred hosting service (Vercel, Netlify, etc.)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is proprietary software. All rights reserved.

## Support

For support and questions, please contact the development team.
