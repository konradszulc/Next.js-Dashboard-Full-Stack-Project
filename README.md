## Konrad's Web Development 2 Final Project ACME Dashboard by Next.js

Welcome to my ACME Financial Dashboard Repo. This was my implementation created after participating in the Next.js course to build a full-stack Dashboard. Course Link provided below in Links section, as well, the Deployment of the application with the demo credentials to view all the different features of the application. 

The Application is a Financial Dashboard for the company ACME, to view their finances, customers and their customer invoices, while showing total overviews with cards and graphs in a clean and responsive page only for a logged in user. This application was created by consistently following the course, as each chapter provides information and assistance in adding different features and technologies, such as Tailwind CSS styling, Server Actions, Database connections, Data Fetching, Routing, Authentication, Forms with validation, Search, Pagination, Metadata, and CRUD (Create, Read, Update, Delete)

## Links

Deployed Application: https://nextjs-dashboard-full-stack.vercel.app/

Demo User Login Information: Email - user@nextmail.com | Password - 123456

Next.js Course: https://nextjs.org/learn/dashboard-app

Demo Video: Link has been Included in Report, and can be requested. Will not be available in Repo

## Key Features

Landing Page
Navigation with side bar layout
Log In Process with proper Authentication
Dashboard overview with cards, graphs, and table
Invoices Page with Search, Pagination
Ability to create, edit or delete Invoices
Database integration, allowing to dynamically fetch and update data, to then display in real time

## Tech Stack

This project includes:

- Next.js
- React and TypeScript
- NextAuth.js for Authentication
- Tailwind CSS
- CSS Modules and Google Fonts 
- Pnpm
- Zod
- PostgreSQL Database specifically Neon
- Node.js
- Git and GitHub for version control
- Vercel for deployment
- bcrypt
- ESLint for accessbility
- clsx for conditional class names
- debounce for search functionality

## Project Structure

```
nextjs-dashboard/
├── app/
│   ├── dashboard/
│   │   ├── (overview)/         # Dashboard overview, including loading state
│   │   ├── customers/          # Customer listing
│   │   ├── invoices/           # Invoice listing, creation, editing, and error pages
│   │   └── layout.tsx          # Shared dashboard layout
│   ├── login/
│   │   └── page.tsx            # Login page
│   ├── seed/
│   │   └── route.ts            # Database seed route
│   ├── ui/
│   │   ├── dashboard/          # Dashboard cards, charts, navigation, and skeletons
│   │   ├── invoices/           # Invoice forms, tables, pagination, and controls
│   │   ├── customers/          # Customer table
│   │   ├── fonts.ts            # Google font configuration
│   │   └── global.css          # Global application styles
│   ├── lib/
│   │   ├── actions.ts          # Server actions
│   │   ├── data.ts             # Database queries
│   │   ├── definitions.ts      # Shared TypeScript types
│   │   ├── placeholder-data.ts # Data to Fill Database for Testing
│   │   └── utils.ts            # Shared utilities
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Public home page
│   └── favicon.ico
├── public/
│   ├── customers/              # Customer profile images
│   ├── hero-desktop.png        # Main Page Image on Desktop
│   └── hero-mobile.png         # Main Page Image on Mobile
├── auth.ts                     # NextAuth configuration
├── proxy.ts                    # Authentication proxy
├── next.config.ts              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
├── package.json                # Dependencies and scripts
├── pnpm-lock.yaml              # pnpm dependency lockfile
├── pnpm-workspace.yaml         # pnpm workspace configuration
├── .gitignore                  # Git ignore file
└── .env.example                # Example environment variables
```

## How Can I run It?

As shown above the Live deployment link is https://nextjs-dashboard-full-stack.vercel.app/. This will take you to landing page, to allow you to login. Trying to traverse the site to it's other routes will be blocked until logged in. Utilize the demo credentials Email - user@nextmail.com | Password - 123456 to test for yourself.

### Local Testing (how to deploy)

This will require multiple steps to get it up and running exactly as the live application. 

Requires Node.js 20.9+ and pnpm installed.

Clone the repository and navigate to the project directory:

```bash
git clone https://github.com/konradszulc/Next.js-Dashboard-Full-Stack-Project.git
cd nextjs-dashboard
```

Go into code editor of choice

```bash
code .
```

Install dependencies using pnpm:

```bash
pnpm install
```

create a .env file by copying the .env.example file and filling in the required environment variables:

```bash
cp .env.example .env
```
Fill in the .env file with your Postgres database connection string for Neon and Auth secret.

Auth Secret can be generated using the following command:

```bash
# macOS
openssl rand -base64 32
# Windows can use https://generate-secret.vercel.app/32
```

Note: Make sure database and authentication credentials are set up correctly in the .env file before running the application.

Start the development server:

```bash
pnpm run dev
``` 
Open your browser and navigate to http://localhost:3000 to view the application.

Seed the database with initial data by visiting the /seed route in your browser (e.g., http://localhost:3000/seed). This will populate the database with sample customers and invoices.

Credentials for the demo user are the same as provided above, Email - user@nextmail.com | Password - 123456 

Enjoy exploring the ACME Financial Dashboard locally!

## Recognition

This project could not have been completed without the great course provided by Next.js, and the many different documentation/knowledge provided such as React foundations or database documentation

For more information, see the [course curriculum](https://nextjs.org/learn) on the Next.js Website.

Completed by Konrad Szulc 2026 For Web Development 2 Laurea 