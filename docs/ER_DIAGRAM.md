# The Signage Operations Platform - ER Diagram

## Entity Relationship Diagram

```mermaid
erDiagram
    %% Core Business Entities
    CUSTOMERS {
        uuid id PK
        string name
        string contact_person
        string phone
        string email UK
        string address
        string city
        enum priority
        timestamp created_at
    }

    PROJECTS {
        uuid id PK
        uuid customer_id FK
        string project_name
        text description
        date start_date
        date expected_completion_date
        date actual_completion_date
        enum status
        timestamp created_at
    }

    PRODUCTS {
        uuid id PK
        uuid project_id FK
        string product_name
        enum signage_type
        int quantity
        string dimensions
        enum manufacturing_status
        timestamp created_at
    }

    %% Materials & Supply Chain
    MATERIALS {
        uuid id PK
        string material_name
        string unit
        timestamp created_at
    }

    SUPPLIERS {
        uuid id PK
        string supplier_name
        string contact_person
        string phone
        string email
        string address
    }

    BILL_OF_MATERIALS {
        uuid id PK
        uuid product_id FK
        uuid material_id FK
        decimal quantity_required
    }

    %% Manufacturing
    MANUFACTURING_BATCHES {
        uuid id PK
        uuid product_id FK
        string batch_code UK
        timestamp started_at
        timestamp completed_at
        enum status
    }

    QUALITY_CHECKS {
        uuid id PK
        uuid batch_id FK
        timestamp inspection_date
        enum result
        text remarks
    }

    %% Inventory Management
    WAREHOUSES {
        uuid id PK
        string warehouse_name
        string location
    }

    INVENTORY {
        uuid id PK
        uuid product_id FK
        int available_quantity
        int allocated_quantity
        timestamp last_updated
    }

    INVENTORY_MOVEMENTS {
        uuid id PK
        uuid inventory_id FK
        enum movement_type
        int quantity
        timestamp created_at
    }

    %% Installation & Maintenance
    INSTALLATIONS {
        uuid id PK
        uuid project_id FK
        uuid product_id FK
        uuid customer_id FK
        string site_address
        date scheduled_date
        date actual_completion_date
        enum status
        timestamp created_at
    }

    INSTALLATION_LOGS {
        uuid id PK
        uuid installation_id FK
        enum log_type
        text message
        string image_url
        timestamp created_at
    }

    MAINTENANCE_REQUESTS {
        uuid id PK
        uuid installation_id FK
        text issue_description
        enum priority
        enum status
        timestamp reported_at
        timestamp resolved_at
        timestamp created_at
        timestamp updated_at
    }

    MAINTENANCE_CONTRACTS {
        uuid id PK
        uuid customer_id FK
        string contract_name
        date start_date
        date end_date
        timestamp created_at
    }

    %% Operations Management
    WORK_ORDERS {
        uuid id PK
        string related_entity
        uuid related_id
        text description
        enum status
        timestamp created_at
    }

    SCHEDULES {
        uuid id PK
        uuid work_order_id FK
        date planned_date
        date actual_date
    }

    %% Financial Management
    INVOICES {
        uuid id PK
        uuid project_id FK
        string invoice_number UK
        decimal amount
        enum status
        timestamp issued_at
    }

    PAYMENTS {
        uuid id PK
        uuid invoice_id FK
        timestamp payment_date
        decimal amount
        enum payment_method
    }

    %% Supporting Tables
    DOCUMENTS {
        uuid id PK
        string related_entity
        uuid related_id
        string file_type
        string file_url
        timestamp uploaded_at
    }

    NOTIFICATIONS {
        uuid id PK
        text message
        string entity_type
        uuid entity_id
        timestamp created_at
    }

    AUDIT_LOGS {
        uuid id PK
        string entity_type
        uuid entity_id
        string action
        timestamp created_at
    }

    SETTINGS {
        uuid id PK
        string key UK
        string value
    }

    %% Relationships
    CUSTOMERS ||--o{ PROJECTS : "has"
    CUSTOMERS ||--o{ INSTALLATIONS : "owns"
    CUSTOMERS ||--o{ MAINTENANCE_CONTRACTS : "contracts"
    
    PROJECTS ||--o{ PRODUCTS : "contains"
    PROJECTS ||--o{ INSTALLATIONS : "includes"
    PROJECTS ||--o{ INVOICES : "billed"
    
    PRODUCTS ||--o{ MANUFACTURING_BATCHES : "produced_in"
    PRODUCTS ||--o{ BILL_OF_MATERIALS : "requires"
    PRODUCTS ||--o{ INVENTORY : "tracked_in"
    PRODUCTS ||--o{ INSTALLATIONS : "installed_as"
    
    MATERIALS ||--o{ BILL_OF_MATERIALS : "used_in"
    
    MANUFACTURING_BATCHES ||--o{ QUALITY_CHECKS : "checked_by"
    
    INVENTORY ||--o{ INVENTORY_MOVEMENTS : "moves"
    
    INSTALLATIONS ||--o{ INSTALLATION_LOGS : "logged_in"
    INSTALLATIONS ||--o{ MAINTENANCE_REQUESTS : "maintained_by"
    
    WORK_ORDERS ||--o{ SCHEDULES : "scheduled_by"
    
    INVOICES ||--o{ PAYMENTS : "paid_by"

    %% Document Relationships (Generic)
    DOCUMENTS }o--|| PROJECTS : "documents"
    DOCUMENTS }o--|| PRODUCTS : "documents"
    DOCUMENTS }o--|| INSTALLATIONS : "documents"
    DOCUMENTS }o--|| MAINTENANCE_REQUESTS : "documents"
    
    %% Notification Relationships (Generic)
    NOTIFICATIONS }o--|| PROJECTS : "notifies"
    NOTIFICATIONS }o--|| INSTALLATIONS : "notifies"
    NOTIFICATIONS }o--|| MAINTENANCE_REQUESTS : "notifies"
    
    %% Audit Relationships (Generic)
    AUDIT_LOGS }o--|| CUSTOMERS : "audits"
    AUDIT_LOGS }o--|| PROJECTS : "audits"
    AUDIT_LOGS }o--|| PRODUCTS : "audits"
    AUDIT_LOGS }o--|| INSTALLATIONS : "audits"
```

## Key Relationships Summary

### Primary Business Flow
1. **Customer → Project → Product → Installation**
   - Customers have multiple projects
   - Projects contain multiple products
   - Products get installed at customer sites

### Manufacturing Flow
1. **Product → Bill of Materials → Manufacturing Batches → Quality Checks**
   - Products require materials (BOM)
   - Products are produced in batches
   - Batches undergo quality checks

### Inventory Flow
1. **Product → Inventory → Inventory Movements**
   - Products are tracked in inventory
   - Inventory movements track stock changes

### Maintenance Flow
1. **Installation → Maintenance Requests → Work Orders**
   - Installed units require maintenance
   - Maintenance requests generate work orders

### Financial Flow
1. **Project → Invoice → Payment**
   - Projects generate invoices
   - Invoices receive payments

## Entity Types & Enums

### Status Enums
- **Project Status**: planning, in_progress, on_hold, completed, cancelled
- **Product Status**: pending, in_production, quality_check, completed
- **Batch Status**: queued, in_progress, quality_check, completed, failed
- **Installation Status**: scheduled, in_progress, completed, cancelled, delayed
- **Maintenance Status**: open, in_progress, resolved, closed
- **Priority Levels**: critical, high, medium, low

### Signage Types
- led, acrylic, hoarding, vinyl, neon, digital, metal

### Movement Types
- in, out, transfer, adjustment

### Payment Methods
- cash, bank_transfer, card, cheque

## Database Features

### Security
- Row Level Security (RLS) enabled on all tables
- UUID primary keys for security
- Foreign key constraints for data integrity

### Audit Trail
- Comprehensive audit logging
- Notification system
- Document management

### Performance
- Indexed foreign keys
- Timestamp fields for tracking
- Optimized for read-heavy operations
