# 📧 ZenMail - Enterprise Business Email Hosting Platform

A complete, production-ready SaaS platform for business email hosting with advanced security tools, built with Next.js 16, React 19, and TypeScript.

![ZenMail](https://img.shields.io/badge/Next.js-16.1.1-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.0.0-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript)
![Node](https://img.shields.io/badge/Node-24.12.0-green?style=for-the-badge&logo=node.js)

## ✨ Features

### 🎯 Core Features
- **Multi-tier Pricing**: Startup (₹9/mo), Business (₹39/mo), Enterprise (₹79/mo)
- **Domain Registration**: Integrated domain checker and registration
- **Email Security Tools**: DMARC, SPF, DKIM, MX, Blacklist, WHOIS analyzers
- **Multi-step Checkout**: Complete order flow with Razorpay integration ready
- **Customer Dashboard**: Email account management and analytics
- **Reseller Program**: 40% commission system
- **Multi-currency Support**: INR, USD, EUR

### 🔐 Security & Authentication
- NextAuth.js with credentials provider
- Password hashing with bcryptjs
- Session management with JWT
- Protected routes and API endpoints

### 🛠️ Technical Highlights
- **Framework**: Next.js 16 App Router with Turbopack
- **Styling**: Tailwind CSS with custom design system
- **Components**: Radix UI primitives
- **Forms**: React Hook Form + Zod validation
- **State**: Zustand for global state
- **Animations**: Framer Motion
- **Database**: Prisma ORM with PostgreSQL
- **Type Safety**: Full TypeScript coverage

## 📂 Project Structure

```
zenmail/
├── app/
│   ├── (marketing pages)
│   │   ├── page.tsx              # Homepage
│   │   ├── startup/              # Startup plan page
│   │   ├── business/             # Business plan page
│   │   ├── enterprise/           # Enterprise plan page
│   │   ├── domains/              # Domain registration
│   │   └── resellers/            # Reseller program
│   ├── tools/                    # Email security tools
│   │   ├── dmarc/               # DMARC analyzer
│   │   ├── spf/                 # SPF checker
│   │   ├── dkim/                # DKIM validator
│   │   ├── mx/                  # MX lookup
│   │   ├── blacklist/           # Blacklist checker
│   │   ├── domain-checker/      # Domain availability
│   │   └── whois/               # WHOIS lookup
│   ├── auth/
│   │   ├── login/               # Login page
│   │   └── register/            # Registration page
│   ├── checkout/                 # Multi-step checkout
│   ├── dashboard/                # Customer dashboard
│   └── api/
│       └── auth/                 # API routes
├── components/
│   ├── ui/                       # Base UI components
│   ├── layout/                   # Header, Footer
│   ├── marketing/                # Marketing components
│   └── tools/                    # Tool components
├── lib/
│   ├── auth.ts                   # NextAuth configuration
│   ├── utils.ts                  # Utility functions
│   └── constants.ts              # App constants
├── prisma/
│   └── schema.prisma             # Database schema
└── public/                       # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 24.12.0 or higher
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/zenmail.git
cd zenmail
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your configuration:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/zenmail"
NEXTAUTH_SECRET="your-secret-key-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

4. **Set up the database**
```bash
npx prisma generate
npx prisma db push
```

5. **Run the development server**
```bash
npm run dev
```

6. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Demo Credentials

For testing the login functionality:
- **Email**: demo@zenmail.com
- **Password**: demo123

## 📦 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript types

## 🎨 Design System

### Colors
- **Primary**: #0d9488 (Teal)
- **Secondary**: #f0fdfa (Light Teal)
- **Text Dark**: #1e293b (Slate)
- **Success**: #10b981
- **Error**: #ef4444
- **Warning**: #f59e0b

### Typography
- **Body**: Inter
- **Headings**: Plus Jakarta Sans

### Animations
- Float animations for background elements
- Hover effects on cards and buttons
- Smooth transitions throughout

## 🗄️ Database Schema

The application uses Prisma ORM with PostgreSQL. Key models include:

- **User**: User accounts and authentication
- **Plan**: Pricing tiers (Startup, Business, Enterprise)
- **Order**: Purchase orders and subscriptions
- **Domain**: Registered domains
- **Mailbox**: Email accounts
- **Reseller**: Reseller program members
- **DNSRecord**: DNS management
- **Invoice**: Billing and invoices
- **SupportTicket**: Customer support

## 🔐 Authentication

Built with NextAuth.js:
- Credentials provider (email/password)
- JWT-based sessions
- Protected routes
- API route protection

## 💳 Payment Integration

Ready for Razorpay integration:
1. Add Razorpay keys to `.env`
2. Implement payment handlers in checkout
3. Handle webhooks for payment confirmation

## 🛠️ Email Security Tools

### DMARC Analyzer
- Checks DMARC DNS records
- Validates policy configuration
- Provides recommendations

### SPF Checker
- Validates SPF records
- Checks DNS lookup limits
- Analyzes sender policy

### DKIM Validator
- Verifies DKIM public keys
- Checks key length and type
- Tests multiple selectors

### MX Lookup
- Retrieves mail server records
- Validates priority settings
- Checks redundancy

### Blacklist Checker
- Tests against 8+ DNSBLs
- Real-time status checking
- Delisting recommendations

### WHOIS Lookup
- Domain registration info
- Expiration date tracking
- Registrar details

## 📱 Pages & Routes

### Public Pages
- `/` - Homepage
- `/startup` - Startup plan details
- `/business` - Business plan details
- `/enterprise` - Enterprise plan details
- `/domains` - Domain registration
- `/resellers` - Reseller program
- `/tools/*` - Email security tools

### Authentication
- `/auth/login` - Login page
- `/auth/register` - Registration page

### Protected Pages
- `/dashboard` - Customer dashboard
- `/checkout` - Order checkout

## 🎯 Key Components

### UI Components (`components/ui/`)
- Button - Multiple variants with loading states
- Card - With hover effects
- Input/Textarea - With validation errors
- Badge - Status indicators
- Label - Form labels

### Layout Components (`components/layout/`)
- Header - Sticky navigation with dropdowns
- Footer - Links and contact info

### Marketing Components (`components/marketing/`)
- Hero - Landing section
- Features - Feature grid
- Pricing - Pricing cards
- ToolsSection - Tools showcase
- CTA - Call-to-action sections

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Manual Deployment

```bash
npm run build
npm start
```

### Docker (Optional)

```dockerfile
FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📈 Performance

- **Turbopack**: Fast refresh and builds
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic route-based splitting
- **Font Optimization**: Google Fonts optimization

## 🧪 Testing

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Build test
npm run build
```

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXTAUTH_SECRET` | NextAuth secret key | Yes |
| `NEXTAUTH_URL` | Application URL | Yes |
| `RAZORPAY_KEY_ID` | Razorpay API key | No |
| `RAZORPAY_KEY_SECRET` | Razorpay secret | No |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Vercel for hosting and deployment
- Radix UI for accessible components
- Tailwind CSS for styling utilities

## 📞 Support

For support, email support@zenmail.com or join our Slack channel.

## 🔗 Links

- **Live Demo**: [https://zenmail.vercel.app](https://zenmail.vercel.app)
- **Documentation**: [https://docs.zenmail.com](https://docs.zenmail.com)
- **API Reference**: [https://api.zenmail.com](https://api.zenmail.com)

---

Built with ❤️ using Next.js 16 and React 19
