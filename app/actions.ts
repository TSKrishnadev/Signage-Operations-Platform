'use server'

import * as api from '@/lib/api'
import { revalidatePath } from 'next/cache'

// ============ CUSTOMER ACTIONS ============

export async function createCustomerAction(formData: FormData) {
  try {
    const getStringOrNull = (key: string) => {
      const value = formData.get(key) as string
      return value && value.trim() ? value : null
    }

    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: getStringOrNull('phone'),
      address: getStringOrNull('address'),
      city: getStringOrNull('city'),
      priority: (formData.get('priority') as string) || 'medium',
      contact_person: getStringOrNull('contact_person'),
    }

    const customer = await api.createCustomer(data as any)
    revalidatePath('/customers')
    return { success: true, data: customer }
  } catch (error) {
    console.error('[v0] Create customer error:', error)
    return { success: false, error: (error as Error).message }
  }
}

export async function updateCustomerAction(id: string, formData: FormData) {
  try {
    const getStringOrNull = (key: string) => {
      const value = formData.get(key) as string
      return value && value.trim() ? value : null
    }

    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: getStringOrNull('phone'),
      address: getStringOrNull('address'),
      city: getStringOrNull('city'),
      priority: (formData.get('priority') as string) || 'medium',
      contact_person: getStringOrNull('contact_person'),
    }

    const customer = await api.updateCustomer(id, data as any)
    revalidatePath('/customers')
    revalidatePath(`/customers/${id}`)
    return { success: true, data: customer }
  } catch (error) {
    console.error('[v0] Update customer error:', error)
    return { success: false, error: (error as Error).message }
  }
}

export async function deleteCustomerAction(id: string) {
  try {
    await api.deleteCustomer(id)
    revalidatePath('/customers')
    return { success: true }
  } catch (error) {
    console.error('[v0] Delete customer error:', error)
    return { success: false, error: (error as Error).message }
  }
}

// ============ PROJECT ACTIONS ============

export async function createProjectAction(formData: FormData) {
  try {
    const customer_id = formData.get('customer_id') as string
    if (!customer_id) {
      throw new Error('Customer is required for a project.')
    }

    const project_name = formData.get('name') as string
    if (!project_name || !project_name.trim()) {
      throw new Error('Project name is required.')
    }

    const data = {
      customer_id,
      project_name,
      description: formData.get('description') as string || null,
      status: 'planning',
      start_date: formData.get('start_date') as string || null,
      expected_completion_date: formData.get('end_date') as string || null,
      actual_completion_date: null,
    }

    const project = await api.createProject(data as any)
    revalidatePath('/projects')
    revalidatePath('/customers')
    revalidatePath(`/customers/${data.customer_id}`)
    return { success: true, data: project }
  } catch (error) {
    console.error('[v0] Create project error:', error)
    return { success: false, error: (error as Error).message }
  }
}

export async function updateProjectAction(id: string, formData: FormData) {
  try {
    const project_name = formData.get('name') as string
    if (!project_name || !project_name.trim()) {
      throw new Error('Project name is required.')
    }

    const data = {
      project_name,
      description: formData.get('description') as string || null,
      status: formData.get('status') as string,
      start_date: formData.get('start_date') as string || null,
      expected_completion_date: formData.get('end_date') as string || null,
      actual_completion_date: null,
    }

    const project = await api.updateProject(id, data as any)
    revalidatePath('/projects')
    revalidatePath('/customers')
    revalidatePath(`/projects/${id}`)
    return { success: true, data: project }
  } catch (error) {
    console.error('[v0] Update project error:', error)
    return { success: false, error: (error as Error).message }
  }
}

export async function deleteProjectAction(id: string) {
  try {
    await api.deleteProject(id)
    revalidatePath('/projects')
    revalidatePath('/customers')
    return { success: true }
  } catch (error) {
    console.error('[v0] Delete project error:', error)
    return { success: false, error: (error as Error).message }
  }
}

// ============ MANUFACTURING ACTIONS ============

export async function createManufacturingAction(formData: FormData) {
  try {
    const batch_code = formData.get('batch_number') as string
    if (!batch_code || !batch_code.trim()) {
      throw new Error('Batch number is required.')
    }

    const data = {
      batch_code,
      product_id: formData.get('product_id') as string || null,
      started_at: formData.get('start_date') as string || null,
      completed_at: formData.get('completion_date') as string || null,
      status: formData.get('status') as string || 'queued',
    }

    const batch = await api.createManufacturingBatch(data as any)
    revalidatePath('/manufacturing')
    revalidatePath('/products')
    if (data.product_id) {
      revalidatePath(`/products/${data.product_id}`)
    }
    return { success: true, data: batch }
  } catch (error) {
    console.error('[v0] Create manufacturing batch error:', error)
    return { success: false, error: (error as Error).message }
  }
}

export async function updateManufacturingAction(id: string, formData: FormData) {
  try {
    const batch_code = formData.get('batch_number') as string
    if (!batch_code || !batch_code.trim()) {
      throw new Error('Batch number is required.')
    }

    const data = {
      batch_code,
      product_id: formData.get('product_id') as string || null,
      started_at: formData.get('start_date') as string || null,
      completed_at: formData.get('completion_date') as string || null,
      status: formData.get('status') as string || 'queued',
    }

    const batch = await api.updateManufacturingBatch(id, data as any)
    revalidatePath('/manufacturing')
    revalidatePath(`/manufacturing/${id}`)
    return { success: true, data: batch }
  } catch (error) {
    console.error('[v0] Update manufacturing batch error:', error)
    return { success: false, error: (error as Error).message }
  }
}

export async function deleteManufacturingAction(id: string) {
  try {
    await api.deleteManufacturingBatch(id)
    revalidatePath('/manufacturing')
    return { success: true }
  } catch (error) {
    console.error('[v0] Delete manufacturing batch error:', error)
    return { success: false, error: (error as Error).message }
  }
}

// ============ INVENTORY ACTIONS ============

export async function createInventoryAction(formData: FormData) {
  try {
    const product_id = formData.get('product_id') as string
    if (!product_id || !product_id.trim()) {
      throw new Error('Product ID is required.')
    }

    const data = {
      product_id,
      available_quantity: formData.get('available_quantity') ? parseInt(formData.get('available_quantity') as string) : 0,
      allocated_quantity: formData.get('allocated_quantity') ? parseInt(formData.get('allocated_quantity') as string) : 0,
    }

    const inventory = await api.createInventory(data as any)
    revalidatePath('/inventory')
    return { success: true, data: inventory }
  } catch (error) {
    console.error('[v0] Create inventory error:', error)
    return { success: false, error: (error as Error).message }
  }
}

export async function updateInventoryAction(id: string, formData: FormData) {
  try {
    const product_id = formData.get('product_id') as string
    if (!product_id || !product_id.trim()) {
      throw new Error('Product ID is required.')
    }

    const data = {
      product_id,
      available_quantity: formData.get('available_quantity') ? parseInt(formData.get('available_quantity') as string) : 0,
      allocated_quantity: formData.get('allocated_quantity') ? parseInt(formData.get('allocated_quantity') as string) : 0,
    }

    const inventory = await api.updateInventory(id, data as any)
    revalidatePath('/inventory')
    revalidatePath(`/inventory/${id}`)
    return { success: true, data: inventory }
  } catch (error) {
    console.error('[v0] Update inventory error:', error)
    return { success: false, error: (error as Error).message }
  }
}

// ============ MAINTENANCE ACTIONS ============

// ============ PRODUCT ACTIONS ============

export async function createManufacturingProductAction(formData: FormData) {
  try {
    const name = formData.get('name') as string
    if (!name || !name.trim()) {
      throw new Error('Product name is required.')
    }

    const data = {
      project_id: formData.get('project_id') as string,
      product_name: name,
      signage_type: formData.get('signage_type') as string || 'led',
      quantity: formData.get('quantity') ? parseInt(formData.get('quantity') as string) : 1,
      dimensions: formData.get('dimensions') as string || null,
      manufacturing_status: 'pending',
    }

    const product = await api.createProduct(data as any)
    revalidatePath('/products')
    revalidatePath('/projects')
    revalidatePath(`/projects/${data.project_id}`)
    return { success: true, data: product }
  } catch (error) {
    console.error('[v0] Create product error:', error)
    return { success: false, error: (error as Error).message }
  }
}

export async function updateManufacturingProductAction(id: string, formData: FormData) {
  try {
    const name = formData.get('name') as string
    if (!name || !name.trim()) {
      throw new Error('Product name is required.')
    }

    const data = {
      product_name: name,
      signage_type: formData.get('signage_type') as string || 'led',
      quantity: formData.get('quantity') ? parseInt(formData.get('quantity') as string) : 1,
      dimensions: formData.get('dimensions') as string || null,
      manufacturing_status: formData.get('manufacturing_status') as string || 'pending',
    }

    const product = await api.updateProduct(id, data as any)
    revalidatePath('/products')
    revalidatePath(`/products/${id}`)
    return { success: true, data: product }
  } catch (error) {
    console.error('[v0] Update product error:', error)
    return { success: false, error: (error as Error).message }
  }
}

// ============ INSTALLATION ACTIONS ============

export async function createInstallationAction(formData: FormData) {
  try {
    const data = {
      project_id: formData.get('project_id') as string,
      product_id: formData.get('product_id') as string,
      customer_id: formData.get('customer_id') as string,
      site_address: formData.get('site_address') as string || null,
      scheduled_date: formData.get('scheduled_date') as string || null,
      actual_completion_date: formData.get('actual_completion_date') as string || null,
      status: 'scheduled',
    }

    const installation = await api.createInstallation(data as any)
    revalidatePath('/installations')
    revalidatePath(`/projects/${data.project_id}`)
    return { success: true, data: installation }
  } catch (error) {
    console.error('[v0] Create installation error:', error)
    return { success: false, error: (error as Error).message }
  }
}

export async function updateInstallationAction(id: string, formData: FormData) {
  try {
    const data = {
      site_address: formData.get('site_address') as string || null,
      scheduled_date: formData.get('scheduled_date') as string || null,
      actual_completion_date: formData.get('actual_completion_date') as string || null,
      status: formData.get('status') as string,
    }

    const installation = await api.updateInstallation(id, data as any)
    revalidatePath('/installations')
    revalidatePath(`/installations/${id}`)
    return { success: true, data: installation }
  } catch (error) {
    console.error('[v0] Update installation error:', error)
    return { success: false, error: (error as Error).message }
  }
}

export async function deleteInstallationAction(id: string) {
  try {
    await api.deleteInstallation(id)
    revalidatePath('/installations')
    return { success: true }
  } catch (error) {
    console.error('[v0] Delete installation error:', error)
    return { success: false, error: (error as Error).message }
  }
}

// ============ MAINTENANCE ACTIONS ============

export async function createMaintenanceAction(formData: FormData) {
  try {
    const data = {
      installation_id: formData.get('installation_id') as string,
      issue_description: formData.get('issue_description') as string || null,
      priority: formData.get('priority') as string || 'medium',
      status: 'open',
    }

    const request = await api.createMaintenanceRequest(data as any)
    revalidatePath('/maintenance')
    revalidatePath(`/installations/${data.installation_id}`)
    return { success: true, data: request }
  } catch (error) {
    console.error('[v0] Create maintenance error:', error)
    return { success: false, error: (error as Error).message }
  }
}

export async function updateMaintenanceAction(id: string, formData: FormData) {
  try {
    const data = {
      status: formData.get('status') as string,
      priority: formData.get('priority') as string,
      assigned_to: formData.get('assigned_to') as string || null,
      description: formData.get('description') as string || null,
    }

    const request = await api.updateMaintenanceRequest(id, data as any)
    revalidatePath('/maintenance')
    return { success: true, data: request }
  } catch (error) {
    console.error('[v0] Update maintenance error:', error)
    return { success: false, error: (error as Error).message }
  }
}

export async function deleteMaintenanceAction(id: string) {
  try {
    await api.deleteMaintenanceRequest(id)
    revalidatePath('/maintenance')
    return { success: true }
  } catch (error) {
    console.error('[v0] Delete maintenance error:', error)
    return { success: false, error: (error as Error).message }
  }
}

// ============ PRODUCT ACTIONS ============

export async function createProductAction(formData: FormData) {
  try {
    const data = {
      project_id: formData.get('project_id') as string,
      product_name: formData.get('name') as string,
      signage_type: formData.get('signage_type') as string || 'led',
      quantity: formData.get('quantity') ? parseInt(formData.get('quantity') as string) : 1,
      dimensions: formData.get('dimensions') as string || null,
      manufacturing_status: 'pending',
    }

    const product = await api.createProduct(data as any)
    revalidatePath('/products')
    return { success: true, data: product }
  } catch (error) {
    console.error('[v0] Create product error:', error)
    return { success: false, error: (error as Error).message }
  }
}

export async function updateProductAction(id: string, formData: FormData) {
  try {
    const data = {
      product_name: formData.get('name') as string,
      signage_type: formData.get('signage_type') as string || 'led',
      quantity: formData.get('quantity') ? parseInt(formData.get('quantity') as string) : 1,
      dimensions: formData.get('dimensions') as string || null,
      manufacturing_status: formData.get('manufacturing_status') as string || 'pending',
    }

    const product = await api.updateProduct(id, data as any)
    revalidatePath('/products')
    return { success: true, data: product }
  } catch (error) {
    console.error('[v0] Update product error:', error)
    return { success: false, error: (error as Error).message }
  }
}

export async function deleteProductAction(id: string) {
  try {
    await api.deleteProduct(id)
    revalidatePath('/products')
    return { success: true }
  } catch (error) {
    console.error('[v0] Delete product error:', error)
    return { success: false, error: (error as Error).message }
  }
}

// ============ INSTALLATION LOG ACTIONS ============

export async function createInstallationLogAction(formData: FormData) {
  try {
    const data = {
      installation_id: formData.get('installation_id') as string,
      log_type: formData.get('log_type') as string,
      message: formData.get('message') as string,
      details: formData.get('details') as string || null,
      created_by: 'system', // TODO: Get from auth context
    }

    const log = await api.createInstallationLog(data as any)
    revalidatePath(`/installations/${data.installation_id}`)
    return { success: true, data: log }
  } catch (error) {
    console.error('[v0] Create installation log error:', error)
    return { success: false, error: (error as Error).message }
  }
}
