# Next.js Application - Environment-Aware Builds & Secrets Management

A production-ready Next.js application with secure environment segregation and automated CI/CD deployment workflows.

## 🎯 Project Overview

This project demonstrates professional-grade secrets management and environment-aware builds for Next.js applications, featuring:

- ✅ **Separate environment configurations** (development, staging, production)
- ✅ **Secure secret management** with GitHub Secrets
- ✅ **Automated CI/CD** with branch-based deployments
- ✅ **Environment verification** scripts
- ✅ **Zero-trust architecture** preventing accidental credential leakage

## 📁 Project Structure

```
next-app/
├── .env.development          # Local development (not committed)
├── .env.staging              # Staging environment (not committed)
├── .env.production           # Production environment (not committed)
├── .env.example              # Template (ONLY file committed)
├── .github/
│   └── workflows/
│       ├── deploy-staging.yml       # Staging deployment
│       └── deploy-production.yml    # Production deployment
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── about/
│   ├── dashboard/
│   ├── news/
│   └── api/
│       └── metrics/
├
├── scripts/
│   └── verify-env.js         # Environment verification
├── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Installation

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env.development

# Edit .env.development with your local credentials
# (Use localhost, test API keys, etc.)

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📜 Available Scripts

### Development
```bash
npm run dev              # Start development server
```

### Building
```bash
npm run build            # Standard build
npm run build:staging    # Build with staging environment
npm run build:production # Build with production environment
```

### Starting
```bash
npm start                # Start production server
npm run start:staging    # Start with staging environment
npm run start:production # Start with production environment
```

### Verification
```bash
npm run env:verify       # Verify environment configuration
```

## 🔐 Environment Configuration

### Environment Files

| File | Purpose | Committed? | Usage |
|------|---------|-----------|-------|
| `.env.development` | Local development | ❌ No | `npm run dev` |
| `.env.staging` | Staging/testing | ❌ No | `npm run build:staging` |
| `.env.production` | Live production | ❌ No | `npm run build:production` |
| `.env.example` | Template | ✅ Yes | Reference for team |

### Key Differences by Environment

| Variable | Development | Staging | Production |
|----------|-------------|---------|------------|
| `NODE_ENV` | development | production | production |
| `NEXT_PUBLIC_API_URL` | localhost:3000 | staging-api.yourapp.com | api.yourapp.com |
| `NEXT_PUBLIC_ENABLE_DEBUG` | true | true | false |
| `LOG_LEVEL` | debug | info | error |
| `STRIPE_SECRET_KEY` | sk_test_dev_* | sk_test_staging_* | sk_live_prod_* |

## 🔒 Security Features

### 1. Git Protection
All secret-containing files are protected by `.gitignore`

### 2. GitHub Secrets
Production secrets stored securely with prefixed naming:
- `STAGING_*` - Staging environment secrets
- `PROD_*` - Production environment secrets

### 3. Automated Secret Injection
CI/CD workflows automatically inject correct secrets based on branch

### 4. Environment Verification
Automated verification catches configuration errors before deployment

## 🚢 Deployment

### Deployment Flow

```
Push to staging → deploy-staging.yml → STAGING_* secrets → staging.yourapp.com
Push to main → deploy-production.yml → PROD_* secrets → www.yourapp.com
```

## 📚 Documentation

Comprehensive documentation is available in the `docs/` directory:

- **[Complete Walkthrough](docs/CONCEPT-2-COMPLETE-WALKTHROUGH.md)** - Full project explanation
- **[Assignment Answer](docs/ASSIGNMENT-ANSWER.md)** - Environment segregation and secret management
- **[Case Study](docs/CASE-STUDY-STAGING-SECRET-BROKE-PRODUCTION.md)** - Real-world incident analysis
- **[Video Script](docs/VIDEO-SCRIPT.md)** - 3-5 minute presentation script
- **[Setup Guide](docs/SETUP-GUIDE.md)** - Step-by-step implementation

## 🛠️ Tech Stack

- **Framework:** Next.js 16
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **CI/CD:** GitHub Actions
- **Secret Management:** GitHub Secrets

## 👨‍💻 Author

**Concept-2: Environment-Aware Builds & Secrets Management in Production**

---

**⭐ If you found this project helpful, please consider giving it a star!** 
