This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Project Structure

This project follows a modular architecture with clearly separated concerns:
my-nextjs-project/ ├── app/ # Next.js App Router (pages and routing) ├── src/ │ ├── components/ # Reusable UI components │ ├── layouts/ # Page layout wrappers │ ├── hooks/ # Custom React hooks │ ├── utils/ # Utility functions and helpers │ └── styles/ # CSS files and style configurations ├── public/ # Static assets (images, fonts, etc.) └── [config files] # ESLint, Prettier, TypeScript configs

### Folder Descriptions

**`app/`** - Next.js 13+ App Router
- Contains all pages and routing logic
- Uses folder-based routing system
- Each folder can have page.tsx, layout.tsx, loading.tsx, error.tsx

**`src/components/`** - Reusable Components
- UI components used across multiple pages
- Each component should be self-contained and reusable
- Examples: Button, Card, Navbar, Footer

**`src/layouts/`** - Layout Components
- Wrapper components for consistent page structure
- Define headers, footers, sidebars
- Examples: MainLayout, DashboardLayout

**`src/hooks/`** - Custom React Hooks
- Reusable logic extracted into hooks
- Must follow React hooks naming convention (use*)
- Examples: useFetch, useAuth, useLocalStorage

**`src/utils/`** - Utility Functions
- Pure JavaScript/TypeScript helper functions
- No React-specific code
- Examples: formatDate, validation, API clients

**`src/styles/`** - Styles and Themes
- CSS variables and theme configurations
- Global styles and animations
- Component-specific CSS modules

## Development Guidelines

1. **Components**: Keep components small and focused
2. **Hooks**: Extract reusable logic into custom hooks
3. **Utils**: Write pure functions for better testability
4. **Styles**: Use CSS modules for component-specific styles
5. **Naming**: Use PascalCase for components, camelCase for functions

