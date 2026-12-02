# The Signage Operations Platform - Data Flow Diagrams

## System Architecture Overview

```mermaid
graph TB
    subgraph "Frontend Layer"
        UI[React/Next.js UI]
        AUTH[Authentication Context]
        STATE[State Management]
    end
    
    subgraph "API Layer"
        API[API Functions]
        VALIDATION[Data Validation]
        ERROR[Error Handling]
    end
    
    subgraph "Database Layer"
        SUPABASE[(Supabase PostgreSQL)]
        RLS[Row Level Security]
        CACHE[Query Cache]
    end
    
    subgraph "External Services"
        EMAIL[Email Service]
        FILES[File Storage]
        WEBHOOKS[Webhooks]
    end
    
    UI --> AUTH
    AUTH --> API
    UI --> STATE
    STATE --> API
    API --> VALIDATION
    VALIDATION --> SUPABASE
    SUPABASE --> RLS
    API --> ERROR
    ERROR --> UI
    SUPABASE --> CACHE
    API --> EMAIL
    API --> FILES
    API --> WEBHOOKS
```

## Core Business Process Flows

### 1. Customer Onboarding Flow

```mermaid
sequenceDiagram
    participant Sales as Sales Rep
    participant UI as Frontend
    participant API as API Layer
    participant DB as Database
    participant Email as Email Service
    
    Sales->>UI: Create New Customer
    UI->>API: POST /api/customers
    API->>DB: INSERT customers
    DB-->>API: Customer ID
    API->>Email: Send Welcome Email
    API-->>UI: Success Response
    UI-->>Sales: Customer Created
```

### 2. Project Management Flow

```mermaid
sequenceDiagram
    participant PM as Project Manager
    participant UI as Frontend
    participant API as API Layer
    participant DB as Database
    participant Notify as Notification System
    
    PM->>UI: Create New Project
    UI->>API: POST /api/projects
    API->>DB: INSERT projects
    API->>Notify: Send Project Notification
    API-->>UI: Project Created
    PM->>UI: Add Products to Project
    UI->>API: POST /api/products
    API->>DB: INSERT products
    API->>DB: UPDATE bill_of_materials
    API-->>UI: Products Added
    PM->>UI: Schedule Installation
    UI->>API: POST /api/installations
    API->>DB: INSERT installations
    API->>Notify: Installation Scheduled
    API-->>UI: Installation Scheduled
```

### 3. Manufacturing Workflow

```mermaid
flowchart TD
    START[Product Created] --> CHECK{Materials Available?}
    CHECK -->|No| ORDER[Order Materials]
    CHECK -->|Yes| BATCH[Create Manufacturing Batch]
    ORDER --> BATCH
    BATCH --> PROD[Start Production]
    PROD --> QUALITY[Quality Check]
    QUALITY --> PASS{Passed?}
    PASS -->|No| REWORK[Re-work/Repair]
    PASS -->|Yes| INVENTORY[Update Inventory]
    REWORK --> QUALITY
    INVENTORY --> INSTALL[Schedule Installation]
    INSTALL --> COMPLETE[Installation Complete]
    
    subgraph "Notifications"
        NOTIFY1[Low Stock Alert]
        NOTIFY2[Production Started]
        NOTIFY3[Quality Check Required]
        NOTIFY4[Ready for Installation]
    end
    
    ORDER --> NOTIFY1
    PROD --> NOTIFY2
    QUALITY --> NOTIFY3
    INVENTORY --> NOTIFY4
```

### 4. Installation Process Flow

```mermaid
sequenceDiagram
    participant Coord as Coordinator
    participant Tech as Technician
    participant UI as Frontend
    participant API as API Layer
    participant DB as Database
    participant GPS as GPS Service
    
    Coord->>UI: Schedule Installation
    UI->>API: POST /api/installations
    API->>DB: INSERT installations
    API-->>UI: Installation Scheduled
    
    Tech->>UI: View Daily Schedule
    UI->>API: GET /api/installations
    API->>DB: SELECT installations
    DB-->>API: Installation List
    API-->>UI: Schedule Data
    
    Tech->>UI: Start Installation
    UI->>API: PUT /api/installations/:id
    API->>DB: UPDATE status = 'in_progress'
    API->>GPS: Track Location
    
    Tech->>UI: Add Installation Log
    UI->>API: POST /api/installation-logs
    API->>DB: INSERT installation_logs
    
    Tech->>UI: Upload Photos
    UI->>API: POST /api/documents
    API->>DB: INSERT documents
    
    Tech->>UI: Complete Installation
    UI->>API: PUT /api/installations/:id
    API->>DB: UPDATE status = 'completed'
    API->>Notify: Installation Complete
    API-->>UI: Success
```

### 5. Maintenance Request Flow

```mermaid
stateDiagram-v2
    [*] --> Reported: Customer Reports Issue
    Reported --> Assigned: Work Order Created
    Assigned --> InProgress: Technician Assigned
    InProgress --> Resolved: Issue Fixed
    InProgress --> OnHold: Parts Required
    OnHold --> InProgress: Parts Available
    Resolved --> Closed: Customer Confirmed
    Resolved --> Reopened: Issue Recurs
    Reopened --> Assigned: New Investigation
    
    note right of Reported
        Create maintenance request
        Notify maintenance team
        Check warranty status
    end note
    
    note right of Assigned
        Create work order
        Schedule technician
        Order parts if needed
    end note
    
    note right of InProgress
        Track technician location
        Log progress updates
        Upload photos/documents
    end note
    
    note right of Resolved
        Quality check
        Customer confirmation
        Update inventory
        Generate invoice
    end note
```

### 6. Inventory Management Flow

```mermaid
flowchart LR
    subgraph "Inbound Flow"
        RECEIVE[Receive Materials]
        INSPECT[Quality Inspection]
        STOCK[Update Stock]
        NOTIFY[Low Stock Alerts]
    end
    
    subgraph "Outbound Flow"
        ALLOCATE[Allocate to Batch]
        TRANSFER[Transfer to Production]
        CONSUME[Consume in Manufacturing]
        UPDATE[Update Inventory]
    end
    
    subgraph "Tracking"
        REALTIME[Real-time Tracking]
        AUDIT[Audit Trail]
        REPORTS[Inventory Reports]
        FORECAST[Demand Forecasting]
    end
    
    RECEIVE --> INSPECT
    INSPECT --> STOCK
    STOCK --> NOTIFY
    STOCK --> ALLOCATE
    ALLOCATE --> TRANSFER
    TRANSFER --> CONSUME
    CONSUME --> UPDATE
    UPDATE --> REALTIME
    REALTIME --> AUDIT
    AUDIT --> REPORTS
    REPORTS --> FORECAST
```

### 7. Financial Flow

```mermaid
sequenceDiagram
    participant PM as Project Manager
    participant Finance as Finance Team
    participant UI as Frontend
    participant API as API Layer
    participant DB as Database
    participant Payment as Payment Gateway
    
    PM->>UI: Create Invoice
    UI->>API: POST /api/invoices
    API->>DB: INSERT invoices
    API-->>UI: Invoice Created
    
    Finance->>UI: View Invoice
    UI->>API: GET /api/invoices
    API->>DB: SELECT invoices
    DB-->>API: Invoice Data
    API-->>UI: Invoice Details
    
    Finance->>UI: Send Invoice
    UI->>API: PUT /api/invoices/:id
    API->>DB: UPDATE status = 'sent'
    API->>Email: Send Invoice Email
    
    Customer->>Payment: Make Payment
    Payment->>API: Payment Webhook
    API->>DB: INSERT payments
    API->>DB: UPDATE invoice status
    API->>Email: Payment Confirmation
    API->>Notify: Payment Received
```

## Data Integration Patterns

### 1. Real-time Data Synchronization

```mermaid
graph LR
    subgraph "Client Side"
        UI[React Components]
        CACHE[Local Cache]
        WEBSOCKET[WebSocket Client]
    end
    
    subgraph "Server Side"
        API[API Server]
        SUPABASE[Supabase Realtime]
        QUEUE[Message Queue]
    end
    
    subgraph "Database"
        POSTGRES[(PostgreSQL)]
        TRIGGERS[Database Triggers]
    end
    
    UI --> CACHE
    CACHE --> WEBSOCKET
    WEBSOCKET --> SUPABASE
    SUPABASE --> QUEUE
    QUEUE --> API
    API --> POSTGRES
    POSTGRES --> TRIGGERS
    TRIGGERS --> SUPABASE
    SUPABASE --> WEBSOCKET
    WEBSOCKET --> UI
```

### 2. Data Validation Pipeline

```mermaid
flowchart TD
    INPUT[User Input] --> CLIENT[Client Validation]
    CLIENT --> API[API Request]
    API --> SCHEMA[Schema Validation]
    SCHEMA --> BUSINESS[Business Rules]
    BUSINESS --> SECURITY[Security Checks]
    SECURITY --> DB[Database Operations]
    DB --> RESPONSE[Response]
    RESPONSE --> CLIENT_UPDATE[Update Client State]
    
    subgraph "Validation Layers"
        CLIENT_VALIDATION[Required Fields]
        CLIENT_VALIDATION --> FORMAT[Format Checking]
        FORMAT --> TYPE[Type Validation]
    end
    
    subgraph "Business Rules"
        PERMISSIONS[Permission Checks]
        PERMISSIONS --> CONSTRAINTS[Data Constraints]
        CONSTRAINTS --> WORKFLOW[Workflow Rules]
    end
    
    CLIENT --> CLIENT_VALIDATION
    BUSINESS --> PERMISSIONS
```

### 3. Error Handling Flow

```mermaid
flowchart TD
    REQUEST[API Request] --> TRY[Try Operation]
    TRY --> SUCCESS{Success?}
    SUCCESS -->|Yes| RESPONSE[Success Response]
    SUCCESS -->|No| CATCH[Catch Error]
    CATCH --> LOG[Log Error]
    LOG --> NOTIFY[Notify Admin]
    NOTIFY --> CLIENT_ERROR[Client Error Response]
    
    subgraph "Error Types"
        VALIDATION[Validation Error]
        PERMISSION[Permission Error]
        DATABASE[Database Error]
        NETWORK[Network Error]
    end
    
    subgraph "Error Handling"
        RETRY[Retry Logic]
        FALLBACK[Fallback Response]
        USER_FEEDBACK[User Feedback]
    end
    
    CATCH --> VALIDATION
    CATCH --> PERMISSION
    CATCH --> DATABASE
    CATCH --> NETWORK
    VALIDATION --> USER_FEEDBACK
    PERMISSION --> USER_FEEDBACK
    DATABASE --> RETRY
    NETWORK --> RETRY
    RETRY --> FALLBACK
```

## Performance Optimization Patterns

### 1. Query Optimization

```mermaid
graph TB
    subgraph "Query Layer"
        APP[Application]
        CACHE[Query Cache]
        POOL[Connection Pool]
    end
    
    subgraph "Database Layer"
        INDEXES[Indexes]
        PARTITIONS[Table Partitions]
        VIEWS[Materialized Views]
    end
    
    APP --> CACHE
    CACHE --> POOL
    POOL --> INDEXES
    INDEXES --> PARTITIONS
    PARTITIONS --> VIEWS
```

### 2. Caching Strategy

```mermaid
flowchart LR
    REQUEST[User Request] --> L1[L1 Cache: Memory]
    L1 --> HIT1{Cache Hit?}
    HIT1 -->|Yes| RESPONSE[Return Response]
    HIT1 -->|No| L2[L2 Cache: Redis]
    L2 --> HIT2{Cache Hit?}
    HIT2 -->|Yes| UPDATE_L1[Update L1 Cache]
    HIT2 -->|No| DB[Database Query]
    DB --> UPDATE_L2[Update L2 Cache]
    UPDATE_L2 --> UPDATE_L1
    UPDATE_L1 --> RESPONSE
```

## Security Data Flow

```mermaid
sequenceDiagram
    participant User as User
    participant Auth as Auth Service
    participant API as API
    participant DB as Database
    participant Audit as Audit Log
    
    User->>Auth: Login Request
    Auth->>DB: Verify Credentials
    DB-->>Auth: User Data
    Auth-->>User: JWT Token
    User->>API: Request with JWT
    API->>Auth: Validate Token
    Auth-->>API: Token Valid
    API->>DB: Query with RLS
    DB-->>API: Filtered Data
    API->>Audit: Log Access
    API-->>User: Response
```

## Data Quality & Governance

### 1. Data Quality Pipeline

```mermaid
flowchart TD
    SOURCE[Data Source] --> VALIDATE[Data Validation]
    VALIDATE --> CLEANSE[Data Cleansing]
    CLEANSE --> ENRICH[Data Enrichment]
    ENRICH --> QUALITY_CHECK[Quality Check]
    QUALITY_CHECK --> PASS{Quality OK?}
    PASS -->|Yes| STORE[Store Clean Data]
    PASS -->|No| REJECT[Reject & Alert]
    REJECT --> SOURCE
    
    subgraph "Validation Rules"
        COMPLETENESS[Completeness]
        ACCURACY[Accuracy]
        CONSISTENCY[Consistency]
        TIMELINESS[Timeliness]
    end
    
    VALIDATE --> COMPLETENESS
    COMPLETENESS --> ACCURACY
    ACCURACY --> CONSISTENCY
    CONSISTENCY --> TIMELINESS
```

### 2. Audit Trail Flow

```mermaid
graph LR
    subgraph "Operations"
        CREATE[Create]
        READ[Read]
        UPDATE[Update]
        DELETE[Delete]
    end
    
    subgraph "Audit Capture"
        BEFORE[Before State]
        AFTER[After State]
        METADATA[Metadata]
        USER_INFO[User Info]
    end
    
    subgraph "Audit Storage"
        LOGS[Audit Logs]
        BACKUP[Backup Storage]
        ANALYTICS[Analytics]
    end
    
    CREATE --> BEFORE
    READ --> BEFORE
    UPDATE --> BEFORE
    UPDATE --> AFTER
    DELETE --> BEFORE
    
    BEFORE --> METADATA
    AFTER --> METADATA
    METADATA --> USER_INFO
    USER_INFO --> LOGS
    LOGS --> BACKUP
    LOGS --> ANALYTICS
```
