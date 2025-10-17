# LiquorPro Website

A comprehensive Next.js-based web application for liquor store management, providing features for inventory management, sales tracking, financial reporting, and multi-tenant support.

## Features

### Core Modules
- **Sales Management**: Track sales transactions and customer orders
- **Inventory Management**: Manage products, brands, and stock levels
- **Financial Management**: Handle financial transactions and reporting
- **User Management**: Multi-role user system with permissions
- **Multi-Tenant Support**: Manage multiple store locations
- **Approval Workflows**: Built-in approval processes for critical operations
- **Reports & Analytics**: Comprehensive reporting capabilities
- **Admin Dashboard**: Centralized management interface

## Tech Stack

- **Framework**: Next.js 15.5.2 with TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI primitives
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Forms**: React Hook Form with Zod validation
- **Testing**: Playwright for E2E testing
- **PWA Support**: Next PWA for progressive web app features
- **Icons**: Lucide React & Heroicons

## Prerequisites

- Node.js 18+
- npm or yarn package manager
- Git

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Tushar010402/Liquor_Web_1.1.git
cd liquorpro-website
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your configuration:
```env
# Add your environment variables here
NEXT_PUBLIC_API_URL=your_api_url
# Add other required variables
```

## Development

Run the development server:

```bash
npm run dev
# or
yarn dev
```

The application will be available at [http://localhost:3001](http://localhost:3001) (configured to run on port 3001 to avoid conflicts).

### Available Scripts

- `npm run dev` - Start development server with Turbopack on port 3001
- `npm run build` - Build production application with Turbopack
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run Playwright tests
- `npm run test:ui` - Run Playwright tests with UI
- `npm run test:headed` - Run Playwright tests in headed mode
- `npm run test:debug` - Debug Playwright tests

## Project Structure

```
liquorpro-website/
├── src/
│   ├── app/             # Next.js app router pages
│   │   ├── app/         # Protected application routes
│   │   │   ├── admin/   # Admin management pages
│   │   │   ├── sales/   # Sales module
│   │   │   ├── inventory/ # Inventory module
│   │   │   ├── finance/ # Finance module
│   │   │   ├── users/   # User management
│   │   │   ├── reports/ # Reports module
│   │   │   └── dashboard/ # Main dashboard
│   │   ├── auth/        # Authentication pages
│   │   ├── about/       # Public about page
│   │   ├── contact/     # Public contact page
│   │   └── features/    # Features showcase
│   ├── components/      # Reusable React components
│   ├── lib/            # Utility functions and helpers
│   ├── hooks/          # Custom React hooks
│   ├── stores/         # Zustand stores
│   └── types/          # TypeScript type definitions
├── public/             # Static assets
├── tests/              # Playwright test files
└── .claude/            # Claude AI configuration
```

## Testing

### Running Tests

```bash
# Run all tests
npm run test

# Run tests with UI
npm run test:ui

# Run tests in headed mode (see browser)
npm run test:headed

# Debug tests
npm run test:debug
```

## Building for Production

1. Build the application:
```bash
npm run build
```

2. Start the production server:
```bash
npm run start
```

## Deployment

The application can be deployed to various platforms:

### Vercel (Recommended)
The easiest deployment method is using [Vercel](https://vercel.com):
1. Connect your GitHub repository
2. Configure environment variables
3. Deploy with automatic CI/CD

### Docker
Build and run with Docker:
```bash
docker build -t liquorpro-website .
docker run -p 3000:3000 liquorpro-website
```

### Other Platforms
- AWS (EC2, ECS, Amplify)
- Google Cloud Platform
- Azure
- Netlify
- Railway

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Commit Convention

Follow conventional commits specification:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

## Support

For support, please open an issue in the GitHub repository or contact the development team.

## License

This project is proprietary software. All rights reserved.

## Acknowledgments

- Built with Next.js by Vercel
- UI components from Radix UI
- Icons from Lucide and Heroicons