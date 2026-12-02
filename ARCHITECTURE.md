# System Architecture Overview

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (Next.js 16)                            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│  Pages (Server Components)                                               │
│  ├─ /customers/page.tsx          ← Renders customer list                │
│  ├─ /projects/page.tsx           ← Renders project list                 │
│  ├─ /installations/page.tsx      ← Renders installations                │
│  └─ /maintenance/page.tsx        ← Renders maintenance requests         │
│                                                                           │
│  Dialogs (Client Components)                                             │
│  ├─ AddCustomerDialog            ← Opens form in modal                  │
│  ├─ AddProjectDialog             ← Opens form in modal                  │
│  ├─ AddInstallationDialog        ← Opens form in modal                  │
│  └─ AddMaintenanceDialog         ← Opens form in modal                  │
│                                                                           │
│  Forms (Client Components)                                               │
│  ├─ CustomerForm                 ← Collects customer data               │
│  ├─ ProjectForm                  ← Collects project data                │
│  ├─ InstallationForm             ← Collects installation data           │
│  └─ MaintenanceForm              ← Collects maintenance data            │
│                                                                           │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ FormData Submission
                                    │
┌─────────────────────────────────────────────────────────────────────────┐
│                    SERVER ACTIONS (Next.js API)                         │
├─────────────────────────────────────────────────────────────────────────┤
│                         /app/actions.ts                                  │
│                                                                           │
│  Create Actions                   Update Actions                        │
│  ├─ createCustomerAction         ├─ updateCustomerAction              │
│  ├─ createProjectAction          ├─ updateProjectAction               │
│  ├─ createInstallationAction     ├─ updateInstallationAction          │
│  └─ createMaintenanceAction      └─ updateMaintenanceAction           │
│                                                                           │
│  Delete Actions                                                          │
│  ├─ deleteCustomerAction                                               │
│  ├─ deleteProjectAction                                                │
│  ├─ deleteInstallationAction                                           │
│  └─ deleteMaintenanceAction                                            │
│                                                                           │
│  Features:                                                               │
│  ├─ FormData parsing              ← Extract form fields                │
│  ├─ Data validation               ← Type checking, defaults            │
│  ├─ Error handling                ← Try-catch blocks                   │
│  └─ Cache invalidation            ← revalidatePath()                   │
│                                                                           │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ Validated Data
                                    │
┌─────────────────────────────────────────────────────────────────────────┐
│                      API LAYER (Database Access)                        │
├─────────────────────────────────────────────────────────────────────────┤
│                          /lib/api.ts                                     │
│                                                                           │
│  Customers API          │  Projects API           │  Other Tables      │
│  ├─ getCustomers()      │  ├─ getProjects()      │  ├─ getProducts    │
│  ├─ getCustomerById()   │  ├─ getProjectById()   │  ├─ getInstallations
│  ├─ createCustomer()    │  ├─ createProject()    │  ├─ getMaintenanceReq
│  ├─ updateCustomer()    │  ├─ updateProject()    │  └─ getTeams       │
│  └─ deleteCustomer()    │  └─ deleteProject()    │                     │
│                         │                         │                     │
│  All functions:                                                          │
│  ├─ Use Supabase client                                                │
│  ├─ Handle Supabase errors                                            │
│  ├─ Return typed data (Customer[], Project[], etc)                    │
│  └─ Return empty array on error (error thrown to server action)       │
│                                                                           │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ Supabase Query
                                    │
┌─────────────────────────────────────────────────────────────────────────┐
│                     SUPABASE CLIENT & TYPES                             │
├─────────────────────────────────────────────────────────────────────────┤
│                      /lib/supabase.ts                                    │
│                                                                           │
│  Client Initialization:                                                  │
│  const supabase = createClient(                                         │
│    NEXT_PUBLIC_SUPABASE_URL,                                          │
│    NEXT_PUBLIC_SUPABASE_ANON_KEY                                      │
│  )                                                                       │
│                                                                           │
│  Type Definitions:                                                       │
│  ├─ Customer (id, name, email, phone, city, etc.)                     │
│  ├─ Project (id, customer_id, name, budget, dates)                    │
│  ├─ Installation (id, project_id, location, status)                   │
│  ├─ MaintenanceRequest (id, installation_id, priority)                │
│  ├─ Product, ManufacturingBatch, etc.                                 │
│  └─ And 5 more types...                                               │
│                                                                           │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ HTTP Request to Supabase
                                    │
┌─────────────────────────────────────────────────────────────────────────┐
│                    SUPABASE DATABASE (Remote)                           │
├─────────────────────────────────────────────────────────────────────────┤
│                    PostgreSQL + REST API                                │
│                                                                           │
│  Tables (10 tables total)                                               │
│  ├─ customers                    ← Customer records                    │
│  ├─ projects                     ← Project records                     │
│  ├─ installations               ← Installation records                 │
│  ├─ products                     ← Product inventory                   │
│  ├─ manufacturing_batches       ← Manufacturing tracking               │
│  ├─ maintenance_requests        ← Maintenance requests                │
│  ├─ installation_teams          ← Team management                      │
│  ├─ team_members                ← Team members                         │
│  ├─ warehouses                  ← Warehouse locations                 │
│  └─ inventory                   ← Stock management                     │
│                                                                           │
│  Features:                                                               │
│  ├─ Auto-generated UUIDs         ← Unique IDs                         │
│  ├─ Automatic timestamps         ← created_at, updated_at             │
│  ├─ Relationships                ← Foreign keys configured            │
│  ├─ Constraints                  ← NOT NULL, UNIQUE                   │
│  └─ RLS Policies                 ← Row-level security (if enabled)   │
│                                                                           │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Detailed Data Flow Diagram

### Create Customer Flow

```
USER                    FRONTEND                SERVER              DATABASE
│                         │                        │                   │
├─ Clicks "Add"           │                        │                   │
│                         │                        │                   │
│                    Dialog Opens                  │                   │
│                    CustomerForm renders          │                   │
│                         │                        │                   │
├─ Fills Form             │                        │                   │
│ (name, email, phone)    │                        │                   │
│                         │                        │                   │
├─ Clicks Submit          │                        │                   │
│                    handleSubmit()                │                   │
│                    FormData collected            │                   │
│                    setIsLoading(true)            │                   │
│                         ├─ Call Server Action ───┤                   │
│                         │                   createCustomerAction      │
│                         │                        │                   │
│                         │                   Parse FormData           │
│                         │                   Validate fields          │
│                         │                   Set defaults             │
│                         │                        ├─ API Call ───────┤
│                         │                        │         INSERT    │
│                         │                        │            │      │
│                         │                        │        Database   │
│                         │                        │        generates  │
│                         │                        │        UUID, etc  │
│                         │                        │            │      │
│                         │                        │  Return object ───┤
│                         │                   Handle Response          │
│                         │                   revalidatePath()         │
│                         │                        │                   │
│                         │◄─ Return Result ───────┤                   │
│                         │                        │                   │
│                    Check success                 │                   │
│                    onSuccess()                   │                   │
│                    Close dialog                  │                   │
│                    Refresh page                  │                   │
│                         │                        │                   │
├─ Sees new customer      │                        │                   │
│ in table                │                        │                   │
│                         │                        │                   │
```

---

## Component Hierarchy

```
App (Layout)
│
├─ Header
│
├─ Sidebar
│
└─ Pages
   │
   ├─ CustomersPage
   │  ├─ DashboardShell
   │  │  └─ AddCustomerDialog
   │  │     └─ CustomerForm
   │  │
   │  ├─ Stats Cards
   │  │
   │  └─ DataTable
   │     ├─ CustomerRow (many)
   │     └─ Link to /customers/[id]
   │
   ├─ ProjectsPage
   │  ├─ DashboardShell
   │  │  └─ AddProjectDialog
   │  │     └─ ProjectForm
   │  │
   │  └─ DataTable
   │
   ├─ InstallationsPage
   │  ├─ DashboardShell
   │  │  └─ AddInstallationDialog
   │  │     └─ InstallationForm
   │  │
   │  └─ DataTable
   │
   └─ MaintenancePage
      ├─ DashboardShell
      │  └─ AddMaintenanceDialog
      │     └─ MaintenanceForm
      │
      └─ DataTable
```

---

## Data Model Relationships

```
┌──────────────────┐
│   CUSTOMERS      │
├──────────────────┤
│ id (PK)          │
│ name             │
│ email            │
│ phone            │
│ address          │
│ city             │
│ state            │
│ postal_code      │
│ country          │
│ company_name     │
│ industry         │
│ status           │
│ created_at       │
│ updated_at       │
└────────┬─────────┘
         │
         │ 1:N
         │
         ▼
┌──────────────────┐         ┌──────────────────┐
│    PROJECTS      │         │  INSTALLATIONS   │
├──────────────────┤         ├──────────────────┤
│ id (PK)          │◄────────│ id (PK)          │
│ customer_id (FK) │    1:N  │ project_id (FK)  │
│ name             │         │ customer_id (FK) │
│ description      │         │ location         │
│ status           │         │ scheduled_date   │
│ budget           │         │ actual_date      │
│ spent            │         │ status           │
│ start_date       │         │ signage_type     │
│ end_date         │         │ dimensions       │
│ location         │         │ notes            │
│ created_at       │         │ created_at       │
│ updated_at       │         │ updated_at       │
└──────────────────┘         └────────┬─────────┘
                                      │
                                      │ 1:N
                                      │
                                      ▼
                          ┌──────────────────────┐
                          │ MAINTENANCE_REQUESTS │
                          ├──────────────────────┤
                          │ id (PK)              │
                          │ installation_id (FK) │
                          │ customer_id (FK)     │
                          │ issue_type           │
                          │ description          │
                          │ priority             │
                          │ status               │
                          │ assigned_to          │
                          │ created_at           │
                          │ updated_at           │
                          └──────────────────────┘

┌──────────────────────┐
│      PRODUCTS        │
├──────────────────────┤
│ id (PK)              │
│ sku                  │
│ name                 │
│ type                 │
│ category             │
│ unit_price           │
│ cost_price           │
│ stock_quantity       │
│ reorder_level        │
│ created_at           │
│ updated_at           │
└──────┬───────────────┘
       │
       │ 1:N
       │
       ▼
┌──────────────────────────────┐
│ MANUFACTURING_BATCHES        │
├──────────────────────────────┤
│ id (PK)                      │
│ project_id (FK)              │
│ product_id (FK)              │
│ batch_number                 │
│ quantity                     │
│ status                       │
│ quality_score                │
│ start_date                   │
│ completion_date              │
│ created_at                   │
│ updated_at                   │
└──────────────────────────────┘
```

---

## Technology Stack

### Frontend
- **Framework:** Next.js 16
- **Language:** TypeScript
- **UI Components:** shadcn/ui
- **Styling:** Tailwind CSS
- **State Management:** React hooks (useState, useContext)
- **Data Fetching:** Native fetch + Server Actions

### Backend
- **Runtime:** Node.js (via Vercel)
- **API Layer:** Next.js Server Actions
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Anon Key
- **Validation:** FormData + TypeScript

### Infrastructure
- **Hosting:** Vercel (via v0)
- **Database Hosting:** Supabase Cloud
- **Environment Variables:** Vercel Vars
- **Caching:** Next.js ISR (revalidatePath)

---

## Error Handling Flow

```
User Submits Form
        │
        ▼
Try Block (Server Action)
        │
        ├─ FormData Parsing
        │
        ├─ Data Validation
        │        │
        │        └─ If invalid → Set error message → Return error
        │
        ├─ API Call
        │        │
        │        └─ If error → Catch block
        │
        ├─ Cache Invalidation
        │
        └─ Return success
                │
                ▼
        Catch Block (Any Error)
                │
                ├─ Log error to console
                │
                └─ Return error message
                        │
                        ▼
                Form displays error
                        │
                        ▼
                User sees friendly message
```

---

## Caching Strategy

```
User Action
        │
        ├─ CREATE/UPDATE/DELETE
        │        │
        │        ├─ Server Action processes
        │        │
        │        ├─ Database updated
        │        │
        │        ├─ revalidatePath() called
        │        │  ├─ /customers (invalidate list)
        │        │  └─ /customers/[id] (invalidate detail)
        │        │
        │        └─ Next.js clears ISR cache
        │
        └─ READ
                 │
                 └─ Server Component fetches fresh data
                    (ISR with cache check)
```

---

## Security Features

```
Input
  │
  ├─ Client-side validation
  │  └─ Required fields, format checks
  │
  ├─ Server Action (secure boundary)
  │  ├─ No direct database access from client
  │  └─ All mutations happen server-side
  │
  ├─ Server-side validation
  │  ├─ FormData parsing
  │  └─ Type checking
  │
  ├─ API Layer
  │  ├─ Supabase authentication
  │  └─ Error handling
  │
  └─ Database
     ├─ Constraints
     └─ RLS Policies (if enabled)
```

---

This architecture ensures:
✅ **Security** - Server actions prevent direct DB access
✅ **Type Safety** - TypeScript throughout stack
✅ **Scalability** - Supabase handles growth
✅ **Reliability** - Error handling at each layer
✅ **Performance** - Next.js caching and optimization
