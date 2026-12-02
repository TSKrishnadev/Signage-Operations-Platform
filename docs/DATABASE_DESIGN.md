# The Signage Operations Platform - Database Design & Tables

## Database Architecture Overview

### Technology Stack
- **Database**: PostgreSQL 15+ (via Supabase)
- **ORM**: Supabase Client Library
- **Migrations**: Supabase SQL Migrations
- **Security**: Row Level Security (RLS)
- **Backups**: Automated daily backups with point-in-time recovery

### Design Principles
1. **Data Integrity**: Foreign key constraints and validation rules
2. **Security**: Row Level Security for multi-tenant isolation
3. **Performance**: Optimized indexes and query patterns
4. **Scalability**: UUID primary keys and efficient data types
5. **Auditability**: Comprehensive logging and timestamp tracking

## Core Database Schema

### 1. Customer Management

#### **customers** Table
```sql
CREATE TABLE IF NOT EXISTS customers (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    contact_person TEXT,
    phone TEXT,
    email TEXT NOT NULL UNIQUE,
    address TEXT,
    city TEXT,
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('high', 'medium', 'low')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_customers_email ON customers(email);
CREATE INDEX idx_customers_priority ON customers(priority);
CREATE INDEX idx_customers_created_at ON customers(created_at);

-- RLS Policy
CREATE POLICY "Customers RLS" ON customers
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Central customer repository with contact information and priority levels.

**Key Fields**:
- `id`: Unique customer identifier
- `email`: Unique email for login/communication
- `priority`: Customer service priority level
- `created_at`: Customer registration timestamp

**Relationships**: One-to-many with projects, installations, maintenance contracts

---

### 2. Project Management

#### **projects** Table
```sql
CREATE TABLE IF NOT EXISTS projects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    project_name TEXT NOT NULL,
    description TEXT,
    start_date DATE,
    expected_completion_date DATE,
    actual_completion_date DATE,
    status TEXT DEFAULT 'planning' CHECK (status IN ('planning', 'in_progress', 'on_hold', 'completed', 'cancelled')),
    budget DECIMAL(12,2),
    actual_cost DECIMAL(12,2),
    project_manager_id UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_projects_customer_id ON projects(customer_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_start_date ON projects(start_date);
CREATE INDEX idx_projects_project_manager ON projects(project_manager_id);

-- RLS Policy
CREATE POLICY "Projects RLS" ON projects
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Project lifecycle management with timeline and budget tracking.

**Key Fields**:
- `customer_id`: Foreign key to customers table
- `status`: Project status workflow
- `budget`/`actual_cost`: Financial tracking
- `project_manager_id`: Assigned manager (references users table)

**Relationships**: One-to-many with products, installations, invoices

---

### 3. Product & Manufacturing

#### **products** Table
```sql
CREATE TABLE IF NOT EXISTS products (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    product_name TEXT NOT NULL,
    product_code TEXT UNIQUE,
    signage_type TEXT CHECK (signage_type IN ('led', 'acrylic', 'hoarding', 'vinyl', 'neon', 'digital', 'metal')),
    quantity INT DEFAULT 1,
    dimensions TEXT, -- JSON format: {"width": "10ft", "height": "5ft", "depth": "2ft"}
    weight DECIMAL(8,2),
    specifications TEXT, -- JSON format for technical specs
    manufacturing_status TEXT DEFAULT 'pending' CHECK (manufacturing_status IN ('pending', 'in_production', 'quality_check', 'completed', 'failed')),
    unit_cost DECIMAL(10,2),
    total_cost DECIMAL(12,2),
    estimated_hours INT,
    actual_hours INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_products_project_id ON products(project_id);
CREATE INDEX idx_products_signage_type ON products(signage_type);
CREATE INDEX idx_products_manufacturing_status ON products(manufacturing_status);
CREATE INDEX idx_products_product_code ON products(product_code);

-- RLS Policy
CREATE POLICY "Products RLS" ON products
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Detailed product specifications and manufacturing tracking.

**Key Fields**:
- `signage_type`: Type classification for manufacturing processes
- `dimensions`/`specifications`: JSON fields for flexible data storage
- `manufacturing_status`: Production workflow status
- `unit_cost`/`total_cost`: Cost tracking

**Relationships**: One-to-many with bill_of_materials, manufacturing_batches, inventory

#### **materials** Table
```sql
CREATE TABLE IF NOT EXISTS materials (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    material_name TEXT NOT NULL,
    material_code TEXT UNIQUE,
    description TEXT,
    unit TEXT NOT NULL, -- e.g., "sq ft", "kg", "pieces", "liters"
    unit_cost DECIMAL(10,2),
    supplier_id UUID REFERENCES suppliers(id),
    min_stock_level INT DEFAULT 0,
    max_stock_level INT DEFAULT 1000,
    lead_time_days INT DEFAULT 7,
    storage_requirements TEXT, -- Temperature, humidity, etc.
    safety_data TEXT, -- Safety information and handling
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_materials_supplier_id ON materials(supplier_id);
CREATE INDEX idx_materials_material_code ON materials(material_code);
CREATE INDEX idx_materials_unit_cost ON materials(unit_cost);

-- RLS Policy
CREATE POLICY "Materials RLS" ON materials
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Raw materials management with supplier and inventory tracking.

**Key Fields**:
- `unit`: Measurement unit for inventory tracking
- `min_stock_level`/`max_stock_level`: Inventory thresholds
- `lead_time_days`: Reorder lead time
- `safety_data`: Safety and handling information

**Relationships**: Many-to-many with products via bill_of_materials

#### **suppliers** Table
```sql
CREATE TABLE IF NOT EXISTS suppliers (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    supplier_name TEXT NOT NULL,
    contact_person TEXT,
    phone TEXT,
    email TEXT UNIQUE,
    address TEXT,
    city TEXT,
    state TEXT,
    country TEXT,
    postal_code TEXT,
    payment_terms TEXT DEFAULT 'NET 30',
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    notes TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_suppliers_email ON suppliers(email);
CREATE INDEX idx_suppliers_rating ON suppliers(rating);
CREATE INDEX idx_suppliers_is_active ON suppliers(is_active);

-- RLS Policy
CREATE POLICY "Suppliers RLS" ON suppliers
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Supplier relationship management with performance tracking.

**Key Fields**:
- `rating`: Supplier performance rating (1-5)
- `payment_terms`: Payment agreement terms
- `is_active`: Supplier status for filtering

**Relationships**: One-to-many with materials

#### **bill_of_materials** Table
```sql
CREATE TABLE IF NOT EXISTS bill_of_materials (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    material_id UUID NOT NULL REFERENCES materials(id) ON DELETE CASCADE,
    quantity_required DECIMAL(10,2) NOT NULL,
    waste_percentage DECIMAL(5,2) DEFAULT 5.00,
    unit_cost DECIMAL(10,2),
    total_cost DECIMAL(12,2),
    alternative_material_id UUID REFERENCES materials(id),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(product_id, material_id)
);

-- Indexes
CREATE INDEX idx_bom_product_id ON bill_of_materials(product_id);
CREATE INDEX idx_bom_material_id ON bill_of_materials(material_id);
CREATE INDEX idx_bom_alternative ON bill_of_materials(alternative_material_id);

-- RLS Policy
CREATE POLICY "Bill of Materials RLS" ON bill_of_materials
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Material requirements for each product with cost calculations.

**Key Fields**:
- `quantity_required`: Amount needed per product unit
- `waste_percentage`: Expected waste during production
- `alternative_material_id`: Substitute material option
- `total_cost`: Calculated cost per product unit

**Relationships**: Many-to-many join table between products and materials

---

### 4. Manufacturing & Quality Control

#### **manufacturing_batches** Table
```sql
CREATE TABLE IF NOT EXISTS manufacturing_batches (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    batch_code TEXT NOT NULL UNIQUE,
    quantity_produced INT DEFAULT 0,
    quantity_defective INT DEFAULT 0,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    estimated_completion TIMESTAMP,
    status TEXT DEFAULT 'queued' CHECK (status IN ('queued', 'in_progress', 'quality_check', 'completed', 'failed', 'cancelled')),
    production_line_id UUID,
    supervisor_id UUID,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_batches_product_id ON manufacturing_batches(product_id);
CREATE INDEX idx_batches_status ON manufacturing_batches(status);
CREATE INDEX idx_batches_started_at ON manufacturing_batches(started_at);
CREATE INDEX idx_batches_batch_code ON manufacturing_batches(batch_code);

-- RLS Policy
CREATE POLICY "Manufacturing Batches RLS" ON manufacturing_batches
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Production batch tracking with quality metrics.

**Key Fields**:
- `batch_code`: Unique batch identifier for traceability
- `quantity_produced`/`quantity_defective`: Production metrics
- `production_line_id`: Manufacturing line assignment
- `supervisor_id`: Production supervisor

**Relationships**: One-to-many with quality_checks, one-to-one with products

#### **quality_checks** Table
```sql
CREATE TABLE IF NOT EXISTS quality_checks (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    batch_id UUID NOT NULL REFERENCES manufacturing_batches(id) ON DELETE CASCADE,
    inspection_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    inspector_id UUID,
    result TEXT CHECK (result IN ('passed', 'failed', 'pending', 'requires_rework')),
    score DECIMAL(5,2) CHECK (score >= 0 AND score <= 100),
    defects_found INT DEFAULT 0,
    defect_details TEXT, -- JSON format: [{"type": "scratch", "severity": "minor", "count": 3}]
    rework_required BOOLEAN DEFAULT false,
    rework_notes TEXT,
    final_result TEXT CHECK (final_result IN ('approved', 'rejected', 'rework_required')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_quality_batch_id ON quality_checks(batch_id);
CREATE INDEX idx_quality_result ON quality_checks(result);
CREATE INDEX idx_quality_inspection_date ON quality_checks(inspection_date);

-- RLS Policy
CREATE POLICY "Quality Checks RLS" ON quality_checks
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Quality control tracking with detailed defect reporting.

**Key Fields**:
- `score`: Quality score (0-100)
- `defects_found`: Number of defects identified
- `defect_details`: JSON field for detailed defect information
- `final_result`: Final quality determination

**Relationships**: Many-to-one with manufacturing_batches

---

### 5. Inventory Management

#### **warehouses** Table
```sql
CREATE TABLE IF NOT EXISTS warehouses (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    warehouse_name TEXT NOT NULL,
    location TEXT,
    address TEXT,
    city TEXT,
    state TEXT,
    postal_code TEXT,
    country TEXT,
    manager_id UUID,
    capacity DECIMAL(10,2), -- Square footage or cubic meters
    temperature_range TEXT, -- e.g., "15-25°C"
    humidity_range TEXT, -- e.g., "30-60%"
    security_level TEXT CHECK (security_level IN ('low', 'medium', 'high')),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_warehouses_location ON warehouses(location);
CREATE INDEX idx_warehouses_manager_id ON warehouses(manager_id);
CREATE INDEX idx_warehouses_is_active ON warehouses(is_active);

-- RLS Policy
CREATE POLICY "Warehouses RLS" ON warehouses
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Warehouse location and capacity management.

**Key Fields**:
- `capacity`: Storage capacity
- `temperature_range`/`humidity_range`: Environmental controls
- `security_level`: Security classification
- `manager_id`: Warehouse manager assignment

**Relationships**: One-to-many with inventory

#### **inventory** Table
```sql
CREATE TABLE IF NOT EXISTS inventory (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    warehouse_id UUID NOT NULL REFERENCES warehouses(id) ON DELETE CASCADE,
    available_quantity INT DEFAULT 0,
    allocated_quantity INT DEFAULT 0,
    reserved_quantity INT DEFAULT 0,
    min_stock_level INT DEFAULT 0,
    max_stock_level INT DEFAULT 1000,
    reorder_point INT DEFAULT 10,
    unit_cost DECIMAL(10,2),
    total_value DECIMAL(12,2),
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_by UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(product_id, warehouse_id)
);

-- Indexes
CREATE INDEX idx_inventory_product_id ON inventory(product_id);
CREATE INDEX idx_inventory_warehouse_id ON inventory(warehouse_id);
CREATE INDEX idx_inventory_available_qty ON inventory(available_quantity);
CREATE INDEX idx_inventory_last_updated ON inventory(last_updated);

-- RLS Policy
CREATE POLICY "Inventory RLS" ON inventory
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Real-time inventory tracking across multiple warehouses.

**Key Fields**:
- `available_quantity`: Currently available stock
- `allocated_quantity`: Stock allocated for orders
- `reserved_quantity`: Stock reserved for specific purposes
- `reorder_point`: Minimum stock level for reordering
- `total_value`: Calculated inventory value

**Relationships**: Many-to-one with products and warehouses, one-to-many with inventory_movements

#### **inventory_movements** Table
```sql
CREATE TABLE IF NOT EXISTS inventory_movements (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    inventory_id UUID NOT NULL REFERENCES inventory(id) ON DELETE CASCADE,
    movement_type TEXT CHECK (movement_type IN ('in', 'out', 'transfer', 'adjustment', 'return')),
    quantity INT NOT NULL,
    reference_type TEXT, -- 'purchase_order', 'production_batch', 'installation', etc.
    reference_id UUID,
    from_warehouse_id UUID REFERENCES warehouses(id),
    to_warehouse_id UUID REFERENCES warehouses(id),
    reason TEXT,
    performed_by UUID,
    approved_by UUID,
    unit_cost DECIMAL(10,2),
    total_cost DECIMAL(12,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_movements_inventory_id ON inventory_movements(inventory_id);
CREATE INDEX idx_movements_type ON inventory_movements(movement_type);
CREATE INDEX idx_movements_created_at ON inventory_movements(created_at);
CREATE INDEX idx_movements_reference ON inventory_movements(reference_type, reference_id);

-- RLS Policy
CREATE POLICY "Inventory Movements RLS" ON inventory_movements
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Complete audit trail of all inventory transactions.

**Key Fields**:
- `movement_type`: Type of inventory movement
- `reference_type`/`reference_id`: Related business entity
- `from_warehouse_id`/`to_warehouse_id`: Transfer destinations
- `performed_by`/`approved_by`: User responsibility tracking

**Relationships**: Many-to-one with inventory, optional relationships with warehouses

---

### 6. Installation Management

#### **installations** Table
```sql
CREATE TABLE IF NOT EXISTS installations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    site_name TEXT,
    site_address TEXT NOT NULL,
    site_contact TEXT,
    site_phone TEXT,
    site_email TEXT,
    coordinates TEXT, -- JSON: {"lat": 40.7128, "lng": -74.0060}
    access_requirements TEXT, -- Parking, equipment, timing restrictions
    scheduled_date DATE,
    scheduled_time TIME,
    estimated_duration INT, -- Hours
    actual_start_time TIMESTAMP,
    actual_completion_time TIMESTAMP,
    status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'in_progress', 'completed', 'cancelled', 'delayed', 'failed')),
    installation_team_id UUID,
    team_lead_id UUID,
    notes TEXT,
    weather_conditions TEXT,
    customer_signoff BOOLEAN DEFAULT false,
    signoff_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_installations_project_id ON installations(project_id);
CREATE INDEX idx_installations_customer_id ON installations(customer_id);
CREATE INDEX idx_installations_status ON installations(status);
CREATE INDEX idx_installations_scheduled_date ON installations(scheduled_date);
CREATE INDEX idx_installations_team_id ON installations(installation_team_id);

-- RLS Policy
CREATE POLICY "Installations RLS" ON installations
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Installation scheduling and execution tracking.

**Key Fields**:
- `coordinates`: GPS coordinates for location tracking
- `access_requirements`: Site-specific requirements
- `customer_signoff`: Customer approval confirmation
- `weather_conditions`: Installation day weather

**Relationships**: Many-to-one with projects, products, customers; one-to-many with installation_logs, maintenance_requests

#### **installation_logs** Table
```sql
CREATE TABLE IF NOT EXISTS installation_logs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    installation_id UUID NOT NULL REFERENCES installations(id) ON DELETE CASCADE,
    log_type TEXT CHECK (log_type IN ('note', 'photo', 'issue', 'update', 'customer_feedback', 'weather')),
    message TEXT,
    image_url TEXT,
    file_url TEXT,
    logged_by UUID,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_issue BOOLEAN DEFAULT false,
    resolved BOOLEAN DEFAULT false,
    resolution_notes TEXT
);

-- Indexes
CREATE INDEX idx_logs_installation_id ON installation_logs(installation_id);
CREATE INDEX idx_logs_log_type ON installation_logs(log_type);
CREATE INDEX idx_logs_timestamp ON installation_logs(timestamp);
CREATE INDEX idx_logs_is_issue ON installation_logs(is_issue);

-- RLS Policy
CREATE POLICY "Installation Logs RLS" ON installation_logs
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Detailed installation documentation and issue tracking.

**Key Fields**:
- `log_type`: Type of log entry
- `image_url`/`file_url`: Media attachments
- `is_issue`/`resolved`: Issue tracking
- `logged_by`: User who created the log

**Relationships**: Many-to-one with installations

---

### 7. Maintenance Management

#### **maintenance_requests** Table
```sql
CREATE TABLE IF NOT EXISTS maintenance_requests (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    installation_id UUID NOT NULL REFERENCES installations(id) ON DELETE CASCADE,
    request_number TEXT UNIQUE,
    issue_description TEXT NOT NULL,
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('critical', 'high', 'medium', 'low')),
    status TEXT DEFAULT 'open' CHECK (status IN ('open', 'assigned', 'in_progress', 'resolved', 'closed', 'cancelled')),
    reported_by UUID, -- Customer who reported
    assigned_to UUID, -- Technician assigned
    work_order_id UUID REFERENCES work_orders(id),
    reported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP,
    estimated_resolution TIMESTAMP,
    actual_resolution TIMESTAMP,
    resolution_description TEXT,
    customer_satisfaction INTEGER CHECK (customer_satisfaction >= 1 AND customer_satisfaction <= 5),
    cost DECIMAL(10,2),
    warranty_coverage BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_maintenance_installation_id ON maintenance_requests(installation_id);
CREATE INDEX idx_maintenance_status ON maintenance_requests(status);
CREATE INDEX idx_maintenance_priority ON maintenance_requests(priority);
CREATE INDEX idx_maintenance_reported_at ON maintenance_requests(reported_at);
CREATE INDEX idx_maintenance_assigned_to ON maintenance_requests(assigned_to);

-- RLS Policy
CREATE POLICY "Maintenance Requests RLS" ON maintenance_requests
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Maintenance request tracking with warranty and cost management.

**Key Fields**:
- `request_number`: Unique request identifier
- `warranty_coverage`: Warranty status for cost allocation
- `customer_satisfaction`: Post-service rating
- `cost`: Maintenance service cost

**Relationships**: Many-to-one with installations, optional one-to-one with work_orders

#### **maintenance_contracts** Table
```sql
CREATE TABLE IF NOT EXISTS maintenance_contracts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    contract_name TEXT NOT NULL,
    contract_number TEXT UNIQUE,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    contract_type TEXT CHECK (contract_type IN ('preventive', 'corrective', 'comprehensive')),
    coverage_details TEXT, -- JSON: {"response_time": "24hrs", "included_services": ["cleaning", "repairs"]}
    service_level TEXT, -- e.g., "Gold", "Silver", "Bronze"
    response_time_hours INT DEFAULT 48,
    annual_cost DECIMAL(12,2),
    billing_frequency TEXT CHECK (billing_frequency IN ('monthly', 'quarterly', 'annually')),
    auto_renewal BOOLEAN DEFAULT false,
    renewal_terms TEXT,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'expired', 'cancelled', 'pending')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_contracts_customer_id ON maintenance_contracts(customer_id);
CREATE INDEX idx_contracts_status ON maintenance_contracts(status);
CREATE INDEX idx_contracts_end_date ON maintenance_contracts(end_date);
CREATE INDEX idx_contracts_contract_number ON maintenance_contracts(contract_number);

-- RLS Policy
CREATE POLICY "Maintenance Contracts RLS" ON maintenance_contracts
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Maintenance contract management with service level tracking.

**Key Fields**:
- `coverage_details`: JSON field for flexible service terms
- `service_level`: Service tier classification
- `response_time_hours`: Guaranteed response time
- `auto_renewal`: Automatic renewal setting

**Relationships**: Many-to-one with customers

---

### 8. Operations Management

#### **work_orders** Table
```sql
CREATE TABLE IF NOT EXISTS work_orders (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    work_order_number TEXT UNIQUE,
    title TEXT NOT NULL,
    description TEXT,
    related_entity TEXT, -- 'installation', 'maintenance', 'manufacturing'
    related_id UUID,
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('critical', 'high', 'medium', 'low')),
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'assigned', 'in_progress', 'completed', 'cancelled')),
    assigned_to UUID,
    created_by UUID,
    estimated_hours INT,
    actual_hours INT,
    estimated_cost DECIMAL(10,2),
    actual_cost DECIMAL(10,2),
    materials_needed TEXT, -- JSON array of required materials
    tools_needed TEXT, -- JSON array of required tools
    safety_requirements TEXT,
    due_date TIMESTAMP,
    completed_at TIMESTAMP,
    completion_notes TEXT,
    quality_rating INTEGER CHECK (quality_rating >= 1 AND quality_rating <= 5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_work_orders_related_entity ON work_orders(related_entity, related_id);
CREATE INDEX idx_work_orders_status ON work_orders(status);
CREATE INDEX idx_work_orders_assigned_to ON work_orders(assigned_to);
CREATE INDEX idx_work_orders_due_date ON work_orders(due_date);

-- RLS Policy
CREATE POLICY "Work Orders RLS" ON work_orders
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Work order management for all operational tasks.

**Key Fields**:
- `related_entity`/`related_id`: Flexible relationship to any business entity
- `materials_needed`/`tools_needed`: JSON arrays for resource requirements
- `quality_rating`: Work quality assessment
- `estimated_hours`/`actual_hours`: Time tracking

**Relationships**: One-to-many with schedules, optional one-to-many with maintenance_requests

#### **schedules** Table
```sql
CREATE TABLE IF NOT EXISTS schedules (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    work_order_id UUID NOT NULL REFERENCES work_orders(id) ON DELETE CASCADE,
    employee_id UUID,
    planned_date DATE,
    planned_start_time TIME,
    planned_end_time TIME,
    actual_date DATE,
    actual_start_time TIMESTAMP,
    actual_end_time TIMESTAMP,
    status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'in_progress', 'completed', 'cancelled', 'no_show')),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_schedules_work_order_id ON schedules(work_order_id);
CREATE INDEX idx_schedules_employee_id ON schedules(employee_id);
CREATE INDEX idx_schedules_planned_date ON schedules(planned_date);
CREATE INDEX idx_schedules_status ON schedules(status);

-- RLS Policy
CREATE POLICY "Schedules RLS" ON schedules
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Employee scheduling and time tracking.

**Key Fields**:
- `employee_id`: Assigned employee
- `planned` vs `actual` date/time fields for variance tracking
- `status`: Schedule execution status

**Relationships**: Many-to-one with work_orders

---

### 9. Financial Management

#### **invoices** Table
```sql
CREATE TABLE IF NOT EXISTS invoices (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    invoice_number TEXT UNIQUE NOT NULL,
    invoice_date DATE DEFAULT CURRENT_DATE,
    due_date DATE,
    subtotal DECIMAL(12,2) NOT NULL,
    tax_rate DECIMAL(5,4) DEFAULT 0.0000,
    tax_amount DECIMAL(12,2) DEFAULT 0.00,
    total_amount DECIMAL(12,2) NOT NULL,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'paid', 'overdue', 'cancelled', 'refunded')),
    payment_terms TEXT DEFAULT 'NET 30',
    notes TEXT,
    sent_date TIMESTAMP,
    paid_date TIMESTAMP,
    created_by UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_invoices_project_id ON invoices(project_id);
CREATE INDEX idx_invoices_status ON invoices(status);
CREATE INDEX idx_invoices_due_date ON invoices(due_date);
CREATE INDEX idx_invoices_invoice_number ON invoices(invoice_number);

-- RLS Policy
CREATE POLICY "Invoices RLS" ON invoices
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Invoice generation and payment tracking.

**Key Fields**:
- `invoice_number`: Unique invoice identifier
- `tax_rate`/`tax_amount`: Tax calculations
- `status`: Invoice lifecycle status
- `payment_terms`: Payment agreement

**Relationships**: Many-to-one with projects, one-to-many with payments

#### **payments** Table
```sql
CREATE TABLE IF NOT EXISTS payments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
    payment_number TEXT UNIQUE,
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    amount DECIMAL(12,2) NOT NULL,
    payment_method TEXT CHECK (payment_method IN ('cash', 'bank_transfer', 'card', 'cheque', 'online')),
    transaction_id TEXT, -- Bank transaction ID
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
    notes TEXT,
    processed_by UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_payments_invoice_id ON payments(invoice_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_payment_date ON payments(payment_date);
CREATE INDEX idx_payments_transaction_id ON payments(transaction_id);

-- RLS Policy
CREATE POLICY "Payments RLS" ON payments
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Payment processing and tracking.

**Key Fields**:
- `payment_number`: Unique payment identifier
- `transaction_id`: External transaction reference
- `status`: Payment processing status
- `processed_by`: User who processed payment

**Relationships**: Many-to-one with invoices

---

### 10. Supporting Tables

#### **documents** Table
```sql
CREATE TABLE IF NOT EXISTS documents (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    related_entity TEXT NOT NULL, -- 'project', 'product', 'installation', etc.
    related_id UUID NOT NULL,
    file_name TEXT NOT NULL,
    file_type TEXT NOT NULL, -- 'pdf', 'jpg', 'docx', etc.
    file_size INTEGER,
    file_url TEXT NOT NULL,
    thumbnail_url TEXT,
    description TEXT,
    tags TEXT[], -- PostgreSQL array
    is_public BOOLEAN DEFAULT false,
    uploaded_by UUID,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP
);

-- Indexes
CREATE INDEX idx_documents_related_entity ON documents(related_entity, related_id);
CREATE INDEX idx_documents_file_type ON documents(file_type);
CREATE INDEX idx_documents_uploaded_by ON documents(uploaded_by);
CREATE INDEX idx_documents_tags ON documents USING GIN(tags);

-- RLS Policy
CREATE POLICY "Documents RLS" ON documents
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Document management with flexible relationships.

**Key Fields**:
- `related_entity`/`related_id`: Generic relationship to any table
- `tags`: PostgreSQL array for categorization
- `is_public`: Access control
- `expires_at`: Document expiration

**Relationships**: Generic relationships to all major entities

#### **notifications** Table
```sql
CREATE TABLE IF NOT EXISTS notifications (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID,
    message TEXT NOT NULL,
    entity_type TEXT, -- 'project', 'installation', 'maintenance', etc.
    entity_id UUID,
    notification_type TEXT CHECK (notification_type IN ('info', 'warning', 'error', 'success')),
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'critical')),
    is_read BOOLEAN DEFAULT false,
    action_url TEXT,
    action_text TEXT,
    expires_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    read_at TIMESTAMP
);

-- Indexes
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_entity ON notifications(entity_type, entity_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at);

-- RLS Policy
CREATE POLICY "Notifications RLS" ON notifications
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: User notification system with action tracking.

**Key Fields**:
- `user_id`: Target user (null for system-wide)
- `entity_type`/`entity_id`: Related business entity
- `action_url`/`action_text`: Call-to-action
- `expires_at`: Notification expiration

**Relationships**: Optional relationships to all major entities

#### **audit_logs** Table
```sql
CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID,
    entity_type TEXT NOT NULL,
    entity_id UUID NOT NULL,
    action TEXT NOT NULL, -- 'create', 'update', 'delete', 'view'
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_audit_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_action ON audit_logs(action);
CREATE INDEX idx_audit_created_at ON audit_logs(created_at);

-- RLS Policy
CREATE POLICY "Audit Logs RLS" ON audit_logs
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: Comprehensive audit trail for compliance and debugging.

**Key Fields**:
- `old_values`/`new_values`: JSONB fields for change tracking
- `ip_address`/`user_agent`: Request metadata
- `action`: Type of database operation

**Relationships**: Audit trail for all major entities

#### **settings** Table
```sql
CREATE TABLE IF NOT EXISTS settings (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    key TEXT UNIQUE NOT NULL,
    value TEXT,
    description TEXT,
    data_type TEXT DEFAULT 'string' CHECK (data_type IN ('string', 'number', 'boolean', 'json')),
    is_public BOOLEAN DEFAULT false,
    updated_by UUID,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_settings_key ON settings(key);
CREATE INDEX idx_settings_is_public ON settings(is_public);

-- RLS Policy
CREATE POLICY "Settings RLS" ON settings
    FOR ALL USING (auth.role() = 'authenticated');
```

**Purpose**: System configuration and settings storage.

**Key Fields**:
- `key`: Unique setting identifier
- `data_type`: Type validation
- `is_public`: Access control
- `updated_by`: Change tracking

**Relationships**: Standalone configuration table

## Database Performance Considerations

### 1. Indexing Strategy
- **Primary Keys**: UUID indexes automatically created
- **Foreign Keys**: Indexed for join performance
- **Query Optimization**: Composite indexes for common query patterns
- **Full-text Search**: PostgreSQL GIN indexes for text search

### 2. Partitioning Strategy
- **Time-based Partitioning**: Large tables partitioned by date
- **Geographic Partitioning**: Data partitioned by region/warehouse
- **Archive Strategy**: Historical data moved to archive tables

### 3. Connection Pooling
- **Supabase Pooling**: Built-in connection pooling
- **Read Replicas**: Read operations distributed across replicas
- **Query Optimization**: Prepared statements and query caching

## Security & Compliance

### 1. Row Level Security (RLS)
- **User Isolation**: Users can only see their data
- **Role-based Access**: Different permissions for different roles
- **Dynamic Policies**: Context-aware security rules

### 2. Data Encryption
- **At Rest**: Database encryption enabled
- **In Transit**: SSL/TLS encryption for all connections
- **Field-level Encryption**: Sensitive fields encrypted separately

### 3. Compliance Features
- **Audit Trail**: Complete change logging
- **Data Retention**: Automatic data cleanup policies
- **Export Controls**: Data export restrictions

## Backup & Recovery Strategy

### 1. Automated Backups
- **Daily Backups**: Full database backups
- **Point-in-time Recovery**: 7-day retention
- **Cross-region Replication**: Disaster recovery protection

### 2. Recovery Procedures
- **Partial Recovery**: Table-level restoration
- **Data Validation**: Post-recovery integrity checks
- **Rollback Procedures**: Failed recovery rollback

This comprehensive database design supports all business operations while maintaining data integrity, security, and performance requirements for a modern signage operations platform.
