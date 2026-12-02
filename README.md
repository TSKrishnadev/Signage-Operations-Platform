# The Signage Operations Platform

> **Enterprise-grade full-stack application for complete signage project lifecycle management**

A comprehensive Next.js 16 + React 19 platform with TypeScript that manages the entire signage operations workflow - from customer acquisition and project planning to manufacturing, installation, and ongoing maintenance.

## Key Features

### **Business Management**
- **Customer Relationship Management** - Complete customer profiles with contact information and priority tracking
- **Project Lifecycle Management** - End-to-end project tracking from planning to completion
- **Real-time Dashboard** - KPIs, charts, and activity monitoring
- **Role-based Access Control** - Admin, project manager, manufacturing supervisor roles

### **Manufacturing & Production**
- **Product Catalog** - Comprehensive product management with specifications
- **Manufacturing Batches** - Production tracking with quality control
- **Bill of Materials** - Material requirements and cost tracking
- **Quality Assurance** - Inspection workflows and defect tracking

### **Inventory & Supply Chain**
- **Multi-warehouse Management** - Track inventory across multiple locations
- **Real-time Stock Tracking** - Available, allocated, and reserved quantities
- **Material Procurement** - Supplier management and reorder points
- **Inventory Movements** - Complete audit trail of all stock movements

### **Installation & Field Operations**
- **Installation Scheduling** - Calendar-based planning with team assignment
- **Site Management** - Location tracking with GPS coordinates
- **Installation Logs** - Photo documentation and progress tracking
- **Customer Sign-off** - Digital approval workflow

### **Maintenance & Support**
- **Maintenance Requests** - Issue tracking with priority management
- **Work Order Management** - Task assignment and completion tracking
- **Maintenance Contracts** - Service level agreements and coverage tracking
- **Technician Assignment** - Field team management

### **Security & Infrastructure**
- **Supabase Authentication** - Secure user management with JWT tokens
- **Row Level Security (RLS)** - Data isolation and access control
- **Real-time Updates** - Live data synchronization
- **Audit Logging** - Complete activity tracking

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Lucide Icons
- **Backend**: Supabase (PostgreSQL), RESTful APIs
- **Authentication**: Supabase Auth, JWT tokens
- **Real-time**: Supabase Realtime, WebSocket connections
- **Deployment**: Vercel-ready, Docker compatible

## Database Architecture

- **13 Core Tables** - Optimized for performance and scalability
- **UUID Primary Keys** - Security and distributed system ready
- **Foreign Key Constraints** - Data integrity enforcement
- **Comprehensive Documentation** - ER diagrams, data flows, and schemas

## Quick Start

### Prerequisites
- Node.js 18+ (Node 20+ recommended)
- npm or pnpm package manager
- Supabase account (free tier available)

### Installation

1. **Clone and install dependencies**
```bash
git clone https://github.com/TSKrishnadev/Signage-Operations-Platform.git
cd Signage-Operations-Platform
npm install
```

2. **Configure environment**
```bash
copy .env.local.example .env.local
```

Edit `.env.local` with your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

> **Important**: You must create a Supabase project and get these values from **Settings → API** in your Supabase dashboard.

3. **Run the application**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Mode
Use demo credentials for quick access:
- **Email**: `demo@signage-ops.com`
- **Password**: `demo123456`

> **Note**: Demo mode bypasses authentication but still requires valid Supabase credentials in `.env.local`.

## Application Structure

```
├── app/                    # Next.js app router
│   ├── auth/              # Authentication pages
│   ├── customers/         # Customer management
│   ├── projects/          # Project tracking
│   ├── manufacturing/     # Production management
│   ├── inventory/         # Stock management
│   ├── installations/     # Field operations
│   └── maintenance/       # Service management
├── components/            # Reusable UI components
├── lib/                   # API functions and utilities
├── docs/                  # Documentation & diagrams
└── database_schema.sql    # Complete database schema
```

## Documentation

- **[ER Diagram](docs/ER_DIAGRAM.md)** - Complete database relationships
- **[Data Flow Diagrams](docs/DATA_FLOW_DIAGRAMS.md)** - System workflows
- **[User Design](docs/USER_DESIGN.md)** - User personas and journeys
- **[Admin Design](docs/ADMIN_DESIGN.md)** - Administrative interfaces
- **[Database Design](docs/DATABASE_DESIGN.md)** - Technical schema details

## Use Cases

### **Signage Companies**
- Manage customer projects from quote to completion
- Track manufacturing progress and quality control
- Schedule installations and field operations
- Handle maintenance contracts and service requests

### **Marketing Agencies**
- Project-based workflow management
- Resource allocation and scheduling
- Client communication and reporting
- Budget tracking and invoicing

### **Facility Management**
- Asset tracking and maintenance scheduling
- Vendor management and procurement
- Compliance documentation
- Cost center management

## Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Environment Variables

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Optional: Additional configuration
NODE_ENV=development
PORT=3000
```

## Key Highlights

- **Real-time Updates** - Live data synchronization across all users
- **Mobile Responsive** - Works seamlessly on desktop, tablet, and mobile
- **Enterprise Security** - Row-level security and audit trails
- **High Performance** - Optimized queries and caching strategies
- **Modern UI** - Clean, intuitive interface with consistent design
- **Rich Analytics** - Comprehensive reporting and insights
- **Extensible** - Modular architecture for easy customization

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

- **Email**: support@signage-ops.com
- **Documentation**: Complete guides in `/docs` folder
- **Issues**: Report bugs via GitHub Issues
- **Discussions**: Feature requests and community support

---

**Built with for the signage industry** | [Live Demo](https://your-demo-url.com) | [Documentation](./docs/)

> **Note**: This is a production-ready application with comprehensive features for managing signage operations at scale. Perfect for signage companies, marketing agencies, and facility management teams.

