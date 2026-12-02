// Database schema types for The Signage operations platform

export type Customer = {
  id: string
  name: string
  contact_person: string
  phone: string
  email: string
  address: string
  city: string
  priority: 'high' | 'medium' | 'low'
  created_at: string
}

export type Project = {
  id: string
  customer_id: string
  project_name: string
  description: string
  start_date: string
  expected_completion_date: string
  actual_completion_date: string | null
  status: 'planning' | 'in_progress' | 'on_hold' | 'completed' | 'cancelled'
  created_at: string
}

export type Product = {
  id: string
  project_id: string
  product_name: string
  signage_type: 'led' | 'acrylic' | 'hoarding' | 'vinyl' | 'neon' | 'digital' | 'metal'
  quantity: number
  dimensions: string
  manufacturing_status: 'pending' | 'in_production' | 'quality_check' | 'completed'
  created_at: string
}

export type Material = {
  id: string
  material_name: string
  unit: string
  created_at: string
}

export type Supplier = {
  id: string
  supplier_name: string
  contact_person: string
  phone: string
  email: string
  address: string
}

export type BillOfMaterials = {
  id: string
  product_id: string
  material_id: string
  quantity_required: number
}

export type ManufacturingBatch = {
  id: string
  product_id: string
  batch_code: string
  started_at: string
  completed_at: string | null
  status: 'queued' | 'in_progress' | 'quality_check' | 'completed' | 'failed'
}

export type QualityCheck = {
  id: string
  batch_id: string
  inspection_date: string
  result: 'passed' | 'failed' | 'pending'
  remarks: string
}

export type Inventory = {
  id: string
  product_id: string
  available_quantity: number
  allocated_quantity: number
  last_updated: string
}

export type Warehouse = {
  id: string
  warehouse_name: string
  location: string
}

export type InventoryMovement = {
  id: string
  inventory_id: string
  movement_type: 'in' | 'out' | 'transfer' | 'adjustment'
  quantity: number
  created_at: string
}

export type Installation = {
  id: string
  project_id: string
  product_id: string
  customer_id: string
  site_address: string
  scheduled_date: string
  actual_completion_date: string | null
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled' | 'delayed'
  created_at: string
}

export type InstallationLog = {
  id: string
  installation_id: string
  log_type: 'note' | 'photo' | 'issue' | 'update'
  message: string
  image_url: string | null
  created_at: string
}

export type MaintenanceRequest = {
  id: string
  installation_id: string
  issue_description: string
  priority: 'critical' | 'high' | 'medium' | 'low'
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  reported_at: string
  resolved_at: string | null
}

export type WorkOrder = {
  id: string
  related_entity: string
  related_id: string
  description: string
  status: 'pending' | 'assigned' | 'in_progress' | 'completed'
  created_at: string
}

export type Schedule = {
  id: string
  work_order_id: string
  planned_date: string
  actual_date: string | null
}

export type Document = {
  id: string
  related_entity: string
  related_id: string
  file_type: string
  file_url: string
  uploaded_at: string
}

export type Invoice = {
  id: string
  project_id: string
  invoice_number: string
  amount: number
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'
  issued_at: string
}

export type Payment = {
  id: string
  invoice_id: string
  payment_date: string
  amount: number
  payment_method: 'cash' | 'bank_transfer' | 'card' | 'cheque'
}

export type Notification = {
  id: string
  message: string
  entity_type: string
  entity_id: string
  created_at: string
}

export type AuditLog = {
  id: string
  entity_type: string
  entity_id: string
  action: string
  created_at: string
}

export type Setting = {
  id: string
  key: string
  value: string
}

// Joined/enriched types for UI
export type ProjectWithCustomer = Project & {
  customer: Customer
}

export type ProductWithProject = Product & {
  project: Project
}

export type InstallationWithDetails = Installation & {
  customer: Customer
  project: Project
  product: Product
}

export type MaintenanceWithInstallation = MaintenanceRequest & {
  installation: Installation
}
