-- Database Schema for ER Diagram Tools
-- Use this file with draw.io, Lucidchart, or other ER diagram tools

-- Customers
CREATE TABLE customers (
    id UUID PRIMARY KEY,
    name TEXT NOT NULL,
    contact_person TEXT,
    phone TEXT,
    email TEXT UNIQUE,
    address TEXT,
    city TEXT,
    priority TEXT,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Projects
CREATE TABLE projects (
    id UUID PRIMARY KEY,
    customer_id UUID,
    project_name TEXT NOT NULL,
    description TEXT,
    start_date DATE,
    expected_completion_date DATE,
    actual_completion_date DATE,
    status TEXT,
    budget DECIMAL,
    actual_cost DECIMAL,
    project_manager_id UUID,
    created_at TIMESTAMP,
    updated_at
);

-- Products
CREATE TABLE products (
    id UUID PRIMARY KEY,
    project_id UUID,
    product_name TEXT NOT NULL,
    product_code TEXT UNIQUE,
    signage_type TEXT,
    quantity INTEGER,
    dimensions TEXT,
    weight DECIMAL,
    specifications TEXT,
    manufacturing_status TEXT,
    unit_cost DECIMAL,
    total_cost DECIMAL,
    estimated_hours INTEGER,
    actual_hours INTEGER,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Materials
CREATE TABLE materials (
    id UUID PRIMARY KEY,
    material_name TEXT NOT NULL,
    material_code TEXT UNIQUE,
    description TEXT,
    unit TEXT NOT NULL,
    unit_cost DECIMAL,
    supplier_id UUID,
    min_stock_level INTEGER,
    max_stock_level INTEGER,
    lead_time_days INTEGER,
    storage_requirements TEXT,
    safety_data TEXT,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Suppliers
CREATE TABLE suppliers (
    id UUID PRIMARY KEY,
    supplier_name TEXT NOT NULL,
    contact_person TEXT,
    phone TEXT,
    email TEXT UNIQUE,
    address TEXT,
    city TEXT,
    state TEXT,
    country TEXT,
    postal_code TEXT,
    payment_terms TEXT,
    rating INTEGER,
    notes TEXT,
    is_active BOOLEAN,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Bill of Materials
CREATE TABLE bill_of_materials (
    id UUID PRIMARY KEY,
    product_id UUID,
    material_id UUID,
    quantity_required DECIMAL,
    waste_percentage DECIMAL,
    unit_cost DECIMAL,
    total_cost DECIMAL,
    alternative_material_id UUID,
    notes TEXT,
    created_at TIMESTAMP,
    updated_at
);

-- Manufacturing Batches
CREATE TABLE manufacturing_batches (
    id UUID PRIMARY KEY,
    product_id UUID,
    batch_code TEXT UNIQUE,
    quantity_produced INTEGER,
    quantity_defective INTEGER,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    estimated_completion TIMESTAMP,
    status TEXT,
    production_line_id UUID,
    supervisor_id UUID,
    notes TEXT,
    created_at TIMESTAMP,
    updated_at
);

-- Quality Checks
CREATE TABLE quality_checks (
    id UUID PRIMARY KEY,
    batch_id UUID,
    inspection_date TIMESTAMP,
    inspector_id UUID,
    result TEXT,
    score DECIMAL,
    defects_found INTEGER,
    defect_details TEXT,
    rework_required BOOLEAN,
    rework_notes TEXT,
    final_result TEXT,
    created_at TIMESTAMP,
    updated_at
);

-- Warehouses
CREATE TABLE warehouses (
    id UUID PRIMARY KEY,
    warehouse_name TEXT NOT NULL,
    location TEXT,
    address TEXT,
    city TEXT,
    state TEXT,
    postal_code TEXT,
    country TEXT,
    manager_id UUID,
    capacity DECIMAL,
    temperature_range TEXT,
    humidity_range TEXT,
    security_level TEXT,
    is_active BOOLEAN,
    created_at TIMESTAMP,
    updated_at
);

-- Inventory
CREATE TABLE inventory (
    id UUID PRIMARY KEY,
    product_id UUID,
    warehouse_id UUID,
    available_quantity INTEGER,
    allocated_quantity INTEGER,
    reserved_quantity INTEGER,
    min_stock_level INTEGER,
    max_stock_level INTEGER,
    reorder_point INTEGER,
    unit_cost DECIMAL,
    total_value DECIMAL,
    last_updated TIMESTAMP,
    updated_by UUID,
    created_at TIMESTAMP
);

-- Inventory Movements
CREATE TABLE inventory_movements (
    id UUID PRIMARY KEY,
    inventory_id UUID,
    movement_type TEXT,
    quantity INTEGER,
    reference_type TEXT,
    reference_id UUID,
    from_warehouse_id UUID,
    to_warehouse_id UUID,
    reason TEXT,
    performed_by UUID,
    approved_by UUID,
    unit_cost DECIMAL,
    total_cost DECIMAL,
    created_at TIMESTAMP
);

-- Installations
CREATE TABLE installations (
    id UUID PRIMARY KEY,
    project_id UUID,
    product_id UUID,
    customer_id UUID,
    site_name TEXT,
    site_address TEXT NOT NULL,
    site_contact TEXT,
    site_phone TEXT,
    site_email TEXT,
    coordinates TEXT,
    access_requirements TEXT,
    scheduled_date DATE,
    scheduled_time TIME,
    estimated_duration INTEGER,
    actual_start_time TIMESTAMP,
    actual_completion_time TIMESTAMP,
    status TEXT,
    installation_team_id UUID,
    team_lead_id UUID,
    notes TEXT,
    weather_conditions TEXT,
    customer_signoff BOOLEAN,
    signoff_date TIMESTAMP,
    created_at TIMESTAMP,
    updated_at
);

-- Installation Logs
CREATE TABLE installation_logs (
    id UUID PRIMARY KEY,
    installation_id UUID,
    log_type TEXT,
    message TEXT,
    image_url TEXT,
    file_url TEXT,
    logged_by UUID,
    timestamp TIMESTAMP,
    is_issue BOOLEAN,
    resolved BOOLEAN,
    resolution_notes TEXT
);

-- Maintenance Requests
CREATE TABLE maintenance_requests (
    id UUID PRIMARY KEY,
    installation_id UUID,
    request_number TEXT UNIQUE,
    issue_description TEXT NOT NULL,
    priority TEXT,
    status TEXT,
    reported_by UUID,
    assigned_to UUID,
    work_order_id UUID,
    reported_at TIMESTAMP,
    resolved_at TIMESTAMP,
    estimated_resolution TIMESTAMP,
    actual_resolution TIMESTAMP,
    resolution_description TEXT,
    customer_satisfaction INTEGER,
    cost DECIMAL,
    warranty_coverage BOOLEAN,
    created_at TIMESTAMP,
    updated_at
);

-- Maintenance Contracts
CREATE TABLE maintenance_contracts (
    id UUID PRIMARY KEY,
    customer_id UUID,
    contract_name TEXT NOT NULL,
    contract_number TEXT UNIQUE,
    start_date DATE,
    end_date DATE,
    contract_type TEXT,
    coverage_details TEXT,
    service_level TEXT,
    response_time_hours INTEGER,
    annual_cost DECIMAL,
    billing_frequency TEXT,
    auto_renewal BOOLEAN,
    renewal_terms TEXT,
    status TEXT,
    created_at TIMESTAMP,
    updated_at
);

-- Work Orders
CREATE TABLE work_orders (
    id UUID PRIMARY KEY,
    work_order_number TEXT UNIQUE,
    title TEXT NOT NULL,
    description TEXT,
    related_entity TEXT,
    related_id UUID,
    priority TEXT,
    status TEXT,
    assigned_to UUID,
    created_by UUID,
    estimated_hours INTEGER,
    actual_hours INTEGER,
    estimated_cost DECIMAL,
    actual_cost DECIMAL,
    materials_needed TEXT,
    tools_needed TEXT,
    safety_requirements TEXT,
    due_date TIMESTAMP,
    completed_at TIMESTAMP,
    completion_notes TEXT,
    quality_rating INTEGER,
    created_at TIMESTAMP,
    updated_at
);

-- Schedules
CREATE TABLE schedules (
    id UUID PRIMARY KEY,
    work_order_id UUID,
    employee_id UUID,
    planned_date DATE,
    planned_start_time TIME,
    planned_end_time TIME,
    actual_date DATE,
    actual_start_time TIMESTAMP,
    actual_end_time TIMESTAMP,
    status TEXT,
    notes TEXT,
    created_at TIMESTAMP,
    updated_at
);

-- Invoices
CREATE TABLE invoices (
    id UUID PRIMARY KEY,
    project_id UUID,
    invoice_number TEXT UNIQUE NOT NULL,
    invoice_date DATE,
    due_date DATE,
    subtotal DECIMAL,
    tax_rate DECIMAL,
    tax_amount DECIMAL,
    total_amount DECIMAL,
    status TEXT,
    payment_terms TEXT,
    notes TEXT,
    sent_date TIMESTAMP,
    paid_date TIMESTAMP,
    created_by UUID,
    created_at TIMESTAMP,
    updated_at
);

-- Payments
CREATE TABLE payments (
    id UUID PRIMARY KEY,
    invoice_id UUID,
    payment_number TEXT UNIQUE,
    payment_date TIMESTAMP,
    amount DECIMAL,
    payment_method TEXT,
    transaction_id TEXT,
    status TEXT,
    notes TEXT,
    processed_by UUID,
    created_at TIMESTAMP,
    updated_at
);

-- Documents
CREATE TABLE documents (
    id UUID PRIMARY KEY,
    related_entity TEXT,
    related_id UUID,
    file_name TEXT,
    file_type TEXT,
    file_size INTEGER,
    file_url TEXT,
    thumbnail_url TEXT,
    description TEXT,
    is_public BOOLEAN,
    uploaded_by UUID,
    uploaded_at TIMESTAMP,
    expires_at TIMESTAMP
);

-- Notifications
CREATE TABLE notifications (
    id UUID PRIMARY KEY,
    user_id UUID,
    message TEXT NOT NULL,
    entity_type TEXT,
    entity_id UUID,
    notification_type TEXT,
    priority TEXT,
    is_read BOOLEAN,
    action_url TEXT,
    action_text TEXT,
    expires_at TIMESTAMP,
    created_at TIMESTAMP,
    read_at TIMESTAMP
);

-- Audit Logs
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY,
    user_id UUID,
    entity_type TEXT,
    entity_id UUID,
    action TEXT,
    old_values TEXT,
    new_values TEXT,
    ip_address TEXT,
    user_agent TEXT,
    created_at TIMESTAMP
);

-- Settings
CREATE TABLE settings (
    id UUID PRIMARY KEY,
    key TEXT UNIQUE,
    value TEXT,
    description TEXT,
    data_type TEXT,
    is_public BOOLEAN,
    updated_by UUID,
    updated_at TIMESTAMP,
    created_at TIMESTAMP
);

-- Relationships
-- customers.id -> projects.customer_id
-- projects.id -> products.project_id
-- products.id -> bill_of_materials.product_id
-- materials.id -> bill_of_materials.material_id
-- products.id -> manufacturing_batches.product_id
-- manufacturing_batches.id -> quality_checks.batch_id
-- products.id -> inventory.product_id
-- warehouses.id -> inventory.warehouse_id
-- inventory.id -> inventory_movements.inventory_id
-- projects.id -> installations.project_id
-- products.id -> installations.product_id
-- customers.id -> installations.customer_id
-- installations.id -> installation_logs.installation_id
-- installations.id -> maintenance_requests.installation_id
-- customers.id -> maintenance_contracts.customer_id
-- work_orders.id -> schedules.work_order_id
-- projects.id -> invoices.project_id
-- invoices.id -> payments.invoice_id
-- maintenance_requests.id -> work_orders.related_id (when related_entity='maintenance_request')
