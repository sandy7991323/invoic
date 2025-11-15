# API Integration Guide

This guide shows how to replace mock data with real API calls.

## Step 1: Create API Service File

Create `src/services/api.ts`:

```typescript
import { Customer, Invoice } from '../mocks/data'

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3001/api'

// ============ CUSTOMERS ============

export const customersAPI = {
  // Get all customers
  getAll: async (): Promise<Customer[]> => {
    const response = await fetch(`${API_BASE}/customers`)
    if (!response.ok) throw new Error('Failed to fetch customers')
    return response.json()
  },

  // Get single customer
  getById: async (id: string): Promise<Customer> => {
    const response = await fetch(`${API_BASE}/customers/${id}`)
    if (!response.ok) throw new Error('Failed to fetch customer')
    return response.json()
  },

  // Create new customer
  create: async (customer: Omit<Customer, 'id' | 'createdAt'>): Promise<Customer> => {
    const response = await fetch(`${API_BASE}/customers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(customer),
    })
    if (!response.ok) throw new Error('Failed to create customer')
    return response.json()
  },

  // Update customer
  update: async (id: string, customer: Partial<Customer>): Promise<Customer> => {
    const response = await fetch(`${API_BASE}/customers/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(customer),
    })
    if (!response.ok) throw new Error('Failed to update customer')
    return response.json()
  },

  // Delete customer
  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE}/customers/${id}`, {
      method: 'DELETE',
    })
    if (!response.ok) throw new Error('Failed to delete customer')
  },
}

// ============ INVOICES ============

export const invoicesAPI = {
  // Get all invoices
  getAll: async (): Promise<Invoice[]> => {
    const response = await fetch(`${API_BASE}/invoices`)
    if (!response.ok) throw new Error('Failed to fetch invoices')
    return response.json()
  },

  // Get single invoice
  getById: async (id: string): Promise<Invoice> => {
    const response = await fetch(`${API_BASE}/invoices/${id}`)
    if (!response.ok) throw new Error('Failed to fetch invoice')
    return response.json()
  },

  // Create new invoice
  create: async (invoice: Omit<Invoice, 'id' | 'createdAt'>): Promise<Invoice> => {
    const response = await fetch(`${API_BASE}/invoices`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invoice),
    })
    if (!response.ok) throw new Error('Failed to create invoice')
    return response.json()
  },

  // Update invoice
  update: async (id: string, invoice: Partial<Invoice>): Promise<Invoice> => {
    const response = await fetch(`${API_BASE}/invoices/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invoice),
    })
    if (!response.ok) throw new Error('Failed to update invoice')
    return response.json()
  },

  // Delete invoice
  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE}/invoices/${id}`, {
      method: 'DELETE',
    })
    if (!response.ok) throw new Error('Failed to delete invoice')
  },

  // Update invoice status
  updateStatus: async (id: string, status: Invoice['status']): Promise<Invoice> => {
    const response = await fetch(`${API_BASE}/invoices/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    if (!response.ok) throw new Error('Failed to update invoice status')
    return response.json()
  },
}

// ============ ERROR HANDLING ============

export const handleAPIError = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message
  }
  return 'An error occurred'
}
```

## Step 2: Update Store to Use API

Update `src/context/store.tsx`:

```typescript
import React, { createContext, useReducer, ReactNode, useEffect } from 'react'
import { Customer, Invoice, mockCustomers, mockInvoices } from '../mocks/data'
import { customersAPI, invoicesAPI } from '../services/api'

export interface AppState {
  customers: Customer[]
  invoices: Invoice[]
  loading: boolean
  error: string | null
}

export type AppAction =
  | { type: 'SET_CUSTOMERS'; payload: Customer[] }
  | { type: 'SET_INVOICES'; payload: Invoice[] }
  | { type: 'ADD_CUSTOMER'; payload: Customer }
  | { type: 'UPDATE_CUSTOMER'; payload: Customer }
  | { type: 'DELETE_CUSTOMER'; payload: string }
  | { type: 'ADD_INVOICE'; payload: Invoice }
  | { type: 'UPDATE_INVOICE'; payload: Invoice }
  | { type: 'DELETE_INVOICE'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }

const initialState: AppState = {
  customers: mockCustomers,
  invoices: mockInvoices,
  loading: false,
  error: null,
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_CUSTOMERS':
      return { ...state, customers: action.payload }
    case 'SET_INVOICES':
      return { ...state, invoices: action.payload }
    case 'ADD_CUSTOMER':
      return { ...state, customers: [...state.customers, action.payload] }
    case 'UPDATE_CUSTOMER':
      return {
        ...state,
        customers: state.customers.map((c) =>
          c.id === action.payload.id ? action.payload : c
        ),
      }
    case 'DELETE_CUSTOMER':
      return {
        ...state,
        customers: state.customers.filter((c) => c.id !== action.payload),
      }
    case 'ADD_INVOICE':
      return { ...state, invoices: [...state.invoices, action.payload] }
    case 'UPDATE_INVOICE':
      return {
        ...state,
        invoices: state.invoices.map((i) =>
          i.id === action.payload.id ? action.payload : i
        ),
      }
    case 'DELETE_INVOICE':
      return {
        ...state,
        invoices: state.invoices.filter((i) => i.id !== action.payload),
      }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    default:
      return state
  }
}

export const AppContext = createContext<{
  state: AppState
  dispatch: React.Dispatch<AppAction>
} | null>(null)

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Fetch data on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true })
        
        // Fetch customers and invoices in parallel
        const [customers, invoices] = await Promise.all([
          customersAPI.getAll(),
          invoicesAPI.getAll(),
        ])

        dispatch({ type: 'SET_CUSTOMERS', payload: customers })
        dispatch({ type: 'SET_INVOICES', payload: invoices })
        dispatch({ type: 'SET_ERROR', payload: null })
      } catch (error) {
        dispatch({
          type: 'SET_ERROR',
          payload: error instanceof Error ? error.message : 'Failed to fetch data',
        })
        // Optionally keep mock data as fallback
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false })
      }
    }

    fetchData()
  }, [])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  const context = React.useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}
```

## Step 3: Update Environment Variables

Create `.env.local`:

```
REACT_APP_API_URL=http://localhost:3001/api
```

Or for production:

```
REACT_APP_API_URL=https://api.example.com/api
```

## Step 4: Update Page Components

Example: Update `src/pages/CreateInvoice.tsx`:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  try {
    setIsLoading(true)
    
    const newInvoice = {
      type: formData.type,
      customerId: formData.customerId,
      date: formData.date,
      dueDate: formData.dueDate,
      items,
      subtotal,
      tax,
      total,
      status: 'draft' as const,
      notes: formData.notes,
    }

    // API call
    const createdInvoice = await invoicesAPI.create(newInvoice)
    
    // Update local state
    dispatch({ type: 'ADD_INVOICE', payload: createdInvoice })
    
    navigate('/invoices')
  } catch (error) {
    alert(handleAPIError(error))
  } finally {
    setIsLoading(false)
  }
}
```

## Backend Example (Node.js/Express)

Here's a simple Express backend example:

```typescript
// backend/server.ts
import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

// In-memory storage (use database in production)
let customers: Customer[] = []
let invoices: Invoice[] = []

// ========== CUSTOMERS ==========
app.get('/api/customers', (req, res) => {
  res.json(customers)
})

app.post('/api/customers', (req, res) => {
  const customer: Customer = {
    id: `cust-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString(),
  }
  customers.push(customer)
  res.status(201).json(customer)
})

app.put('/api/customers/:id', (req, res) => {
  const index = customers.findIndex((c) => c.id === req.params.id)
  if (index === -1) return res.status(404).json({ error: 'Not found' })
  customers[index] = { ...customers[index], ...req.body }
  res.json(customers[index])
})

app.delete('/api/customers/:id', (req, res) => {
  customers = customers.filter((c) => c.id !== req.params.id)
  res.status(204).send()
})

// ========== INVOICES ==========
app.get('/api/invoices', (req, res) => {
  res.json(invoices)
})

app.post('/api/invoices', (req, res) => {
  const invoice: Invoice = {
    id: `inv-${Date.now()}`,
    invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
    ...req.body,
    createdAt: new Date().toISOString(),
  }
  invoices.push(invoice)
  res.status(201).json(invoice)
})

app.put('/api/invoices/:id', (req, res) => {
  const index = invoices.findIndex((i) => i.id === req.params.id)
  if (index === -1) return res.status(404).json({ error: 'Not found' })
  invoices[index] = { ...invoices[index], ...req.body }
  res.json(invoices[index])
})

app.delete('/api/invoices/:id', (req, res) => {
  invoices = invoices.filter((i) => i.id !== req.params.id)
  res.status(204).send()
})

app.listen(3001, () => {
  console.log('Server running on http://localhost:3001')
})
```

## Key Points

1. **Error Handling**: Always wrap API calls in try-catch
2. **Loading States**: Set loading flag during API calls
3. **Type Safety**: Use TypeScript for request/response types
4. **Environment Variables**: Use .env for API URLs
5. **Parallel Requests**: Use Promise.all for independent requests
6. **Fallback Data**: Keep mock data as fallback if needed
7. **Request Timeout**: Consider adding timeout handling
8. **Authentication**: Add auth headers if needed

## Testing with Mock Data

Keep mock data for testing:

```typescript
// In pages/CreateInvoice.tsx
const USE_MOCK_DATA = process.env.REACT_APP_USE_MOCK === 'true'

const handleSubmit = async () => {
  if (USE_MOCK_DATA) {
    // Use mock dispatch
    dispatch({ type: 'ADD_INVOICE', payload: newInvoice })
  } else {
    // Use API
    await invoicesAPI.create(newInvoice)
  }
}
```

## Migration Checklist

- [ ] Create `src/services/api.ts`
- [ ] Update `src/context/store.tsx` with API calls
- [ ] Create `.env.local` with API URL
- [ ] Update all page components with API calls
- [ ] Add loading indicators
- [ ] Add error handling
- [ ] Test with backend
- [ ] Update error boundaries
- [ ] Add request logging
- [ ] Implement retry logic

## Useful Libraries

```json
{
  "axios": "^1.6.0",
  "swr": "^2.2.0",
  "react-query": "^3.39.0",
  "fetch-retry": "^5.0.0"
}
```

For more advanced data fetching, consider using React Query or SWR instead of manual fetch calls.
