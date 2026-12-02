CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    contact_person TEXT,
    phone TEXT,
    email TEXT NOT NULL UNIQUE,
    address TEXT,
    city TEXT,
    priority TEXT DEFAULT 'medium',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL,
    project_name TEXT NOT NULL,
    description TEXT,
    start_date DATE,
    expected_completion_date DATE,
    actual_completion_date DATE,
    status TEXT DEFAULT 'planning',
    budget DECIMAL(12,2),
    actual_cost DECIMAL(12,2),
    project_manager_id UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL,
    product_name TEXT NOT NULL,
    product_code TEXT UNIQUE,
    signage_type TEXT,
    quantity INTEGER DEFAULT 1,
    dimensions TEXT,
    weight DECIMAL(8,2),
    specifications TEXT,
    manufacturing_status TEXT DEFAULT 'pending',
    unit_cost DECIMAL(10,2),
    total_cost DECIMAL(12,2),
    estimated_hours INTEGER,
    actual_hours INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

CREATE TABLE materials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    material_name TEXT NOT NULL,
    material_code TEXT UNIQUE,
    description TEXT,
    unit TEXT NOT NULL,
    unit_cost DECIMAL(10,2),
    supplier_id UUID,
    min_stock_level INTEGER DEFAULT 0,
    max_stock_level INTEGER DEFAULT 1000,
    lead_time_days INTEGER DEFAULT 7,
    storage_requirements TEXT,
    safety_data TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE suppliers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
    rating INTEGER,
    notes TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE bill_of_materials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL,
    material_id UUID NOT NULL,
    quantity_required DECIMAL(10,2) NOT NULL,
    waste_percentage DECIMAL(5,2) DEFAULT 5.00,
    unit_cost DECIMAL(10,2),
    total_cost DECIMAL(12,2),
    alternative_material_id UUID,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (material_id) REFERENCES materials(id) ON DELETE CASCADE,
    FOREIGN KEY (alternative_material_id) REFERENCES materials(id),
    UNIQUE(product_id, material_id)
);

CREATE TABLE manufacturing_batches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL,
    batch_code TEXT NOT NULL UNIQUE,
    quantity_produced INTEGER DEFAULT 0,
    quantity_defective INTEGER DEFAULT 0,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    estimated_completion TIMESTAMP,
    status TEXT DEFAULT 'queued',
    production_line_id UUID,
    supervisor_id UUID,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE quality_checks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    batch_id UUID NOT NULL,
    inspection_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    inspector_id UUID,
    result TEXT,
    score DECIMAL(5,2),
    defects_found INTEGER DEFAULT 0,
    defect_details TEXT,
    rework_required BOOLEAN DEFAULT false,
    rework_notes TEXT,
    final_result TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (batch_id) REFERENCES manufacturing_batches(id) ON DELETE CASCADE
);

CREATE TABLE warehouses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    warehouse_name TEXT NOT NULL,
    location TEXT,
    address TEXT,
    city TEXT,
    state TEXT,
    postal_code TEXT,
    country TEXT,
    manager_id UUID,
    capacity DECIMAL(10,2),
    temperature_range TEXT,
    humidity_range TEXT,
    security_level TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE inventory (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL,
    warehouse_id UUID NOT NULL,
    available_quantity INTEGER DEFAULT 0,
    allocated_quantity INTEGER DEFAULT 0,
    reserved_quantity INTEGER DEFAULT 0,
    min_stock_level INTEGER DEFAULT 0,
    max_stock_level INTEGER DEFAULT 1000,
    reorder_point INTEGER DEFAULT 10,
    unit_cost DECIMAL(10,2),
    total_value DECIMAL(12,2),
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_by UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (warehouse_id) REFERENCES warehouses(id) ON DELETE CASCADE,
    UNIQUE(product_id, warehouse_id)
);

CREATE TABLE inventory_movements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    inventory_id UUID NOT NULL,
    movement_type TEXT,
    quantity INTEGER NOT NULL,
    reference_type TEXT,
    reference_id UUID,
    from_warehouse_id UUID,
    to_warehouse_id UUID,
    reason TEXT,
    performed_by UUID,
    approved_by UUID,
    unit_cost DECIMAL(10,2),
    total_cost DECIMAL(12,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (inventory_id) REFERENCES inventory(id) ON DELETE CASCADE,
    FOREIGN KEY (from_warehouse_id) REFERENCES warehouses(id),
    FOREIGN KEY (to_warehouse_id) REFERENCES warehouses(id)
);

CREATE TABLE installations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL,
    product_id UUID NOT NULL,
    customer_id UUID NOT NULL,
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
    status TEXT DEFAULT 'scheduled',
    installation_team_id UUID,
    team_lead_id UUID,
    notes TEXT,
    weather_conditions TEXT,
    customer_signoff BOOLEAN DEFAULT false,
    signoff_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

CREATE TABLE installation_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    installation_id UUID NOT NULL,
    log_type TEXT,
    message TEXT,
    image_url TEXT,
    file_url TEXT,
    logged_by UUID,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_issue BOOLEAN DEFAULT false,
    resolved BOOLEAN DEFAULT false,
    resolution_notes TEXT,
    FOREIGN KEY (installation_id) REFERENCES installations(id) ON DELETE CASCADE
);

CREATE TABLE maintenance_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    installation_id UUID NOT NULL,
    request_number TEXT UNIQUE,
    issue_description TEXT NOT NULL,
    priority TEXT DEFAULT 'medium',
    status TEXT DEFAULT 'open',
    reported_by UUID,
    assigned_to UUID,
    work_order_id UUID,
    reported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP,
    estimated_resolution TIMESTAMP,
    actual_resolution TIMESTAMP,
    resolution_description TEXT,
    customer_satisfaction INTEGER,
    cost DECIMAL(10,2),
    warranty_coverage BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (installation_id) REFERENCES installations(id) ON DELETE CASCADE
);

CREATE TABLE maintenance_contracts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL,
    contract_name TEXT NOT NULL,
    contract_number TEXT UNIQUE,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    contract_type TEXT,
    coverage_details TEXT,
    service_level TEXT,
    response_time_hours INTEGER DEFAULT 48,
    annual_cost DECIMAL(12,2),
    billing_frequency TEXT,
    auto_renewal BOOLEAN DEFAULT false,
    renewal_terms TEXT,
    status TEXT DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

CREATE TABLE work_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    work_order_number TEXT UNIQUE,
    title TEXT NOT NULL,
    description TEXT,
    related_entity TEXT,
    related_id UUID,
    priority TEXT DEFAULT 'medium',
    status TEXT DEFAULT 'pending',
    assigned_to UUID,
    created_by UUID,
    estimated_hours INTEGER,
    actual_hours INTEGER,
    estimated_cost DECIMAL(10,2),
    actual_cost DECIMAL(10,2),
    materials_needed TEXT,
    tools_needed TEXT,
    safety_requirements TEXT,
    due_date TIMESTAMP,
    completed_at TIMESTAMP,
    completion_notes TEXT,
    quality_rating INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE schedules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    work_order_id UUID NOT NULL,
    employee_id UUID,
    planned_date DATE,
    planned_start_time TIME,
    planned_end_time TIME,
    actual_date DATE,
    actual_start_time TIMESTAMP,
    actual_end_time TIMESTAMP,
    status TEXT DEFAULT 'scheduled',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (work_order_id) REFERENCES work_orders(id) ON DELETE CASCADE
);

CREATE TABLE invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL,
    invoice_number TEXT UNIQUE NOT NULL,
    invoice_date DATE DEFAULT CURRENT_DATE,
    due_date DATE,
    subtotal DECIMAL(12,2) NOT NULL,
    tax_rate DECIMAL(5,4) DEFAULT 0.0000,
    tax_amount DECIMAL(12,2) DEFAULT 0.00,
    total_amount DECIMAL(12,2) NOT NULL,
    status TEXT DEFAULT 'draft',
    payment_terms TEXT DEFAULT 'NET 30',
    notes TEXT,
    sent_date TIMESTAMP,
    paid_date TIMESTAMP,
    created_by UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_id UUID NOT NULL,
    payment_number TEXT UNIQUE,
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    amount DECIMAL(12,2) NOT NULL,
    payment_method TEXT,
    transaction_id TEXT,
    status TEXT DEFAULT 'pending',
    notes TEXT,
    processed_by UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE CASCADE
);

CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    related_entity TEXT NOT NULL,
    related_id UUID NOT NULL,
    file_name TEXT NOT NULL,
    file_type TEXT NOT NULL,
    file_size INTEGER,
    file_url TEXT NOT NULL,
    thumbnail_url TEXT,
    description TEXT,
    tags TEXT[],
    is_public BOOLEAN DEFAULT false,
    uploaded_by UUID,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP
);

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID,
    message TEXT NOT NULL,
    entity_type TEXT,
    entity_id UUID,
    notification_type TEXT,
    priority TEXT DEFAULT 'medium',
    is_read BOOLEAN DEFAULT false,
    action_url TEXT,
    action_text TEXT,
    expires_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    read_at TIMESTAMP
);

CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID,
    entity_type TEXT NOT NULL,
    entity_id UUID NOT NULL,
    action TEXT NOT NULL,
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key TEXT UNIQUE NOT NULL,
    value TEXT,
    description TEXT,
    data_type TEXT DEFAULT 'string',
    is_public BOOLEAN DEFAULT false,
    updated_by UUID,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Foreign key constraints for suppliers and materials
ALTER TABLE materials ADD FOREIGN KEY (supplier_id) REFERENCES suppliers(id);

-- Foreign key constraint for work_orders and maintenance_requests
ALTER TABLE maintenance_requests ADD FOREIGN KEY (work_order_id) REFERENCES work_orders(id);
