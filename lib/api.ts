import { supabase, type Customer, type Installation, type Inventory, type MaintenanceRequest, type ManufacturingBatch, type Product, type Project, type Warehouse, type Material, type Supplier, type BillOfMaterials, type QualityCheck, type InventoryMovement, type InstallationLog, type MaintenanceContract, type WorkOrder, type Schedule, type Document, type Invoice, type Payment, type Notification, type AuditLog, type Setting } from './supabase'

// Customers API
export async function getCustomers() {
  const { data, error } = await supabase
    .from('customers')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as Customer[]
}

export async function getCustomerById(id: string) {
  const { data, error } = await supabase
    .from('customers')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) throw error
  return data as Customer
}

// Projects API
export async function getProjects() {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as Project[]
}

export async function getProjectById(id: string) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) throw error
  return data as Project
}

export async function getProjectsByCustomer(customerId: string) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('customer_id', customerId)
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data as Project[]
}

// Products API
export async function getProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as Product[]
}

export async function getProductById(id: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) throw error
  return data as Product
}

// Warehouses API
export async function getWarehouses() {
  const { data, error } = await supabase
    .from('warehouses')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as Warehouse[]
}

// Inventory API
export async function getInventory() {
  const { data, error } = await supabase
    .from('inventory')
    .select('*')
    .order('last_updated', { ascending: false })

  if (error) throw error
  return data as Inventory[]
}

// Manufacturing Batches API
export async function getManufacturingBatches() {
  const { data, error } = await supabase
    .from('manufacturing_batches')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as ManufacturingBatch[]
}

export async function getManufacturingBatchesByProject(projectId: string) {
  const { data, error } = await supabase
    .from('manufacturing_batches')
    .select('*, products!inner(*)')
    .eq('products.project_id', projectId)
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data as ManufacturingBatch[]
}

export async function getManufacturingBatchById(id: string) {
  const { data, error } = await supabase
    .from('manufacturing_batches')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) throw error
  return data as ManufacturingBatch
}

// Installations API
export async function getInstallations() {
  const { data, error } = await supabase
    .from('installations')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as Installation[]
}

export async function getInstallationById(id: string) {
  const { data, error } = await supabase
    .from('installations')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) throw error
  return data as Installation
}

export async function getInstallationsByProject(projectId: string) {
  const { data, error } = await supabase
    .from('installations')
    .select('*')
    .eq('project_id', projectId)
    .order('scheduled_date', { ascending: true })
  
  if (error) throw error
  return data as Installation[]
}

export async function getInstallationsByCustomer(customerId: string) {
  const { data, error } = await supabase
    .from('installations')
    .select('*')
    .eq('customer_id', customerId)
    .order('scheduled_date', { ascending: true })
  
  if (error) throw error
  return data as Installation[]
}

export async function getUpcomingInstallations() {
  const { data, error } = await supabase
    .from('installations')
    .select('*')
    .eq('status', 'scheduled')
    .order('scheduled_date', { ascending: true })
    .limit(5)

  if (error) throw error
  return data as Installation[]
}

// Maintenance Requests API
export async function getMaintenanceRequests() {
  const { data, error } = await supabase
    .from('maintenance_requests')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as MaintenanceRequest[]
}

export async function getMaintenanceByInstallation(installationId: string) {
  const { data, error } = await supabase
    .from('maintenance_requests')
    .select('*')
    .eq('installation_id', installationId)
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data as MaintenanceRequest[]
}

export async function getMaintenanceRequestsByInstallation(installationId: string) {
  const { data, error } = await supabase
    .from('maintenance_requests')
    .select('*')
    .eq('installation_id', installationId)
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data as MaintenanceRequest[]
}

export async function getMaintenanceById(id: string) {
  const { data, error } = await supabase
    .from('maintenance_requests')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) throw error
  return data as MaintenanceRequest
}

export async function getMaintenanceAlerts() {
  const { data, error } = await supabase
    .from('maintenance_requests')
    .select('*')
    .in('priority', ['critical', 'high'])
    .eq('status', 'open')
    .order('created_at', { ascending: false })
    .limit(5)

  if (error) throw error
  return data as MaintenanceRequest[]
}

// ============ CREATE OPERATIONS ============

export async function createCustomer(customer: Omit<Customer, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('customers')
    .insert([customer])
    .select()
    .single()
  
  if (error) throw error
  return data as Customer
}

export async function createProject(project: Omit<Project, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('projects')
    .insert([project])
    .select()
    .single()
  
  if (error) throw error
  return data as Project
}

export async function createProduct(product: Omit<Product, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('products')
    .insert([product])
    .select()
    .single()
  
  if (error) throw error
  return data as Product
}

export async function createInstallation(installation: Omit<Installation, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('installations')
    .insert([installation])
    .select()
    .single()
  
  if (error) throw error
  return data as Installation
}

export async function createManufacturingBatch(batch: Omit<ManufacturingBatch, 'id'>) {
  const { data, error } = await supabase
    .from('manufacturing_batches')
    .insert([batch])
    .select()
    .single()
  
  if (error) throw error
  return data as ManufacturingBatch
}

export async function createMaintenanceRequest(request: Omit<MaintenanceRequest, 'id' | 'created_at' | 'updated_at' | 'reported_at'>) {
  const { data, error } = await supabase
    .from('maintenance_requests')
    .insert([{ ...request, reported_at: new Date().toISOString() }])
    .select()
    .single()
  
  if (error) throw error
  return data as MaintenanceRequest
}

export async function createWarehouse(warehouse: Omit<Warehouse, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('warehouses')
    .insert([warehouse])
    .select()
    .single()
  
  if (error) throw error
  return data as Warehouse
}

export async function createInventory(inventory: Omit<Inventory, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('inventory')
    .insert([inventory])
    .select()
    .single()
  
  if (error) throw error
  return data as Inventory
}

export async function createInstallationLog(log: Omit<InstallationLog, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('installation_logs')
    .insert([log])
    .select()
    .single()
  
  if (error) throw error
  return data as InstallationLog
}

// ============ UPDATE OPERATIONS ============

export async function updateCustomer(id: string, updates: Partial<Omit<Customer, 'id' | 'created_at' | 'updated_at'>>) {
  const { data, error } = await supabase
    .from('customers')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data as Customer
}

export async function updateProject(id: string, updates: Partial<Omit<Project, 'id' | 'created_at' | 'updated_at'>>) {
  const { data, error } = await supabase
    .from('projects')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data as Project
}

export async function updateProduct(id: string, updates: Partial<Omit<Product, 'id' | 'created_at' | 'updated_at'>>) {
  const { data, error } = await supabase
    .from('products')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data as Product
}

export async function updateInstallation(id: string, updates: Partial<Omit<Installation, 'id' | 'created_at' | 'updated_at'>>) {
  const { data, error } = await supabase
    .from('installations')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data as Installation
}

export async function updateManufacturingBatch(id: string, updates: Partial<Omit<ManufacturingBatch, 'id' | 'created_at' | 'updated_at'>>) {
  const { data, error } = await supabase
    .from('manufacturing_batches')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data as ManufacturingBatch
}

export async function updateMaintenanceRequest(id: string, updates: Partial<Omit<MaintenanceRequest, 'id' | 'created_at' | 'updated_at' | 'reported_at'>>) {
  const { data, error } = await supabase
    .from('maintenance_requests')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data as MaintenanceRequest
}

export async function updateWarehouse(id: string, updates: Partial<Omit<Warehouse, 'id'>>) {
  const { data, error } = await supabase
    .from('warehouses')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data as Warehouse
}

export async function updateInventory(id: string, updates: Partial<Omit<Inventory, 'id' | 'last_updated'>>) {
  const { data, error } = await supabase
    .from('inventory')
    .update({ ...updates, last_updated: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data as Inventory
}

// ============ DELETE OPERATIONS ============

export async function deleteCustomer(id: string) {
  const { error } = await supabase
    .from('customers')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

export async function deleteProject(id: string) {
  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

export async function deleteProduct(id: string) {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

export async function deleteInstallation(id: string) {
  const { error } = await supabase
    .from('installations')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

export async function deleteManufacturingBatch(id: string) {
  const { error } = await supabase
    .from('manufacturing_batches')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

export async function deleteMaintenanceRequest(id: string) {
  const { error } = await supabase
    .from('maintenance_requests')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

export async function deleteWarehouse(id: string) {
  const { error } = await supabase
    .from('warehouses')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

export async function deleteInventory(id: string) {
  const { error } = await supabase
    .from('inventory')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}
