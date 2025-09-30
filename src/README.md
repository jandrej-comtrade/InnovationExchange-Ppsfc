# PPFS Digital Client Onboarding System

A comprehensive digital client onboarding system for Protection & Prosperity Financial Services (PPFS), built with modern technologies and designed for security, compliance, and user experience.

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 20+ (for local development)
- PostgreSQL 15+ (for local development)
- Redis 7+ (for local development)

### Environment Setup

1. Copy the environment template:
   ```bash
   cp env.example .env
   ```

2. Update the `.env` file with your configuration:
   - Database credentials
   - API keys for third-party services
   - Auth0 configuration
   - AWS credentials

### Running with Docker Compose

Start all services with a single command:

```bash
docker-compose up -d
```

This will start:
- PostgreSQL database (port 5432)
- Redis cache (port 6379)
- Backend API (port 3001)
- Frontend React app (port 3000)
- Nginx reverse proxy (port 80)

### Accessing the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **API Documentation**: http://localhost:3001/api/docs
- **Health Check**: http://localhost:3001/health

## 🏗️ Architecture

### Backend (NestJS + TypeScript)
- **Framework**: NestJS with TypeScript
- **Database**: PostgreSQL with TypeORM
- **Authentication**: Auth0 integration
- **Caching**: Redis for session management
- **File Storage**: AWS S3 for document storage
- **OCR**: Google Document AI integration
- **KYC**: Onfido integration
- **E-Signature**: DocuSign integration
- **PDF Generation**: Puppeteer for report generation

### Frontend (React + TypeScript)
- **Framework**: React 18 with TypeScript
- **UI Library**: Material-UI (MUI)
- **State Management**: React Context + React Query
- **Forms**: React Hook Form with Yup validation
- **Authentication**: Auth0 React SDK
- **Routing**: React Router v6
- **Styling**: Material-UI theming with PPFS branding

### Database Schema
- **Clients**: Core client information and session management
- **Client Profiles**: Personal details, contact information
- **KYC Verifications**: Identity verification and AML compliance
- **Document Uploads**: File management and OCR processing
- **Needs Analysis**: Financial analysis and recommendations
- **Financial Data**: Goals, employment, income, assets, liabilities
- **Protection Policies**: Existing insurance policies
- **Pension Schemes**: Retirement planning data
- **Audit Logs**: Comprehensive audit trail for compliance

## 🔧 Development

### Local Development Setup

1. **Backend Development**:
   ```bash
   cd backend
   npm install
   npm run start:dev
   ```

2. **Frontend Development**:
   ```bash
   cd frontend
   npm install
   npm start
   ```

3. **Database Setup**:
   ```bash
   # Run migrations
   cd backend
   npm run migration:run
   ```

### Available Scripts

#### Backend
- `npm run start:dev` - Start development server
- `npm run build` - Build for production
- `npm run test` - Run tests
- `npm run migration:generate` - Generate new migration
- `npm run migration:run` - Run migrations

#### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🔐 Security Features

- **Authentication**: Auth0 with MFA support
- **Authorization**: Role-based access control (RBAC)
- **Data Encryption**: AES-256 encryption for sensitive data
- **Audit Logging**: Comprehensive audit trail
- **Rate Limiting**: API rate limiting and throttling
- **CORS**: Configured CORS policies
- **Security Headers**: Comprehensive security headers
- **Input Validation**: Server-side validation with class-validator

## 📊 Key Features

### Client Onboarding
- **Guided Fact-Find**: Step-by-step questionnaire
- **Auto-Save**: Automatic saving every 60 seconds
- **Session Management**: 30-minute timeout, 90-day retention
- **Joint Client Support**: Individual and joint client workflows
- **Mobile Responsive**: Progressive Web App (PWA)

### Document Processing
- **OCR Integration**: Google Document AI for document processing
- **File Upload**: Secure file upload to AWS S3
- **Document Types**: ID, proof of address, policies, pension statements
- **Admin Review**: Human-in-the-loop OCR verification

### KYC/AML Compliance
- **Identity Verification**: Onfido integration with liveness checks
- **Risk Assessment**: Automated risk scoring
- **Enhanced Due Diligence**: Risk-based triggers
- **Compliance Monitoring**: Real-time status tracking

### Financial Analysis
- **Real-Time Calculations**: Life cover gaps, retirement shortfalls
- **Needs Analysis**: Automated financial needs assessment
- **Recommendations**: AI-powered product suggestions
- **Visual Reports**: Charts and graphs for better understanding

### E-Signature Workflow
- **DocuSign Integration**: Secure electronic signatures
- **Required Documents**: Terms of Business, Consent, LOA, Declaration
- **Workflow Management**: Automated signature workflows
- **Status Tracking**: Real-time signature status

### Reporting
- **PDF Generation**: Automated report generation with Puppeteer
- **Branded Reports**: PPFS-branded client reports
- **Visual Charts**: Assets vs. liabilities, income vs. expenses
- **Recommendations**: Personalized next steps

## 🌐 API Documentation

The API documentation is available at `/api/docs` when running the application. It includes:

- **Authentication**: Auth0 integration endpoints
- **Clients**: Client management and onboarding
- **Documents**: File upload and OCR processing
- **KYC**: Identity verification workflows
- **Analysis**: Financial needs analysis
- **Reports**: PDF report generation
- **E-Signature**: Electronic signature workflows
- **CRM**: CRM integration endpoints
- **Webhooks**: Third-party integration webhooks

## 🚀 Deployment

### Production Deployment

1. **Environment Configuration**:
   - Set production environment variables
   - Configure AWS credentials
   - Set up Auth0 production environment
   - Configure third-party API keys

2. **Database Setup**:
   - Run production migrations
   - Set up database backups
   - Configure connection pooling

3. **Security Configuration**:
   - Enable SSL/TLS certificates
   - Configure firewall rules
   - Set up monitoring and alerting

### Docker Production Build

```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Deploy to production
docker-compose -f docker-compose.prod.yml up -d
```

## 📈 Monitoring and Analytics

- **Application Monitoring**: Built-in health checks
- **Performance Monitoring**: Response time tracking
- **Error Tracking**: Comprehensive error logging
- **Audit Logging**: Complete audit trail
- **Analytics**: User behavior and conversion tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is proprietary software developed for Protection & Prosperity Financial Services.

## 🆘 Support

For technical support or questions:
- Create an issue in the repository
- Contact the development team
- Check the API documentation

---

**Built with ❤️ for PPFS Digital Transformation**






