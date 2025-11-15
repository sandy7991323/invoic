// Mock data types and sample data
export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address: string
  city: string
  country: string
  createdAt: string
}

export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  total: number
}

export interface Invoice {
  id: string
  invoiceNumber: string
  type: 'sales' | 'purchase'
  customerId: string
  date: string
  dueDate: string
  items: InvoiceItem[]
  subtotal: number
  tax: number
  total: number
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'
  notes?: string
  createdAt: string
}

// Mock Customers
export const mockCustomers: Customer[] = [
  {
    id: 'cust-001',
    name: 'Acme Corporation',
    email: 'contact@acme.com',
    phone: '+1-555-0101',
    address: '123 Business Ave',
    city: 'New York',
    country: 'USA',
    createdAt: '2024-01-15',
  },
  {
    id: 'cust-002',
    name: 'Global Tech Solutions',
    email: 'sales@globaltech.com',
    phone: '+1-555-0102',
    address: '456 Innovation Blvd',
    city: 'San Francisco',
    country: 'USA',
    createdAt: '2024-02-20',
  },
  {
    id: 'cust-003',
    name: 'Creative Minds Ltd',
    email: 'hello@creativeminds.co.uk',
    phone: '+44-20-7946-0958',
    address: '789 Design Street',
    city: 'London',
    country: 'UK',
    createdAt: '2024-03-10',
  },
  {
    id: 'cust-004',
    name: 'NextGen Industries',
    email: 'info@nextgen.de',
    phone: '+49-30-1234-5678',
    address: '321 Future Lane',
    city: 'Berlin',
    country: 'Germany',
    createdAt: '2024-04-05',
  },
]

// Mock Invoices
export const mockInvoices: Invoice[] = [
  {
    id: 'inv-001',
    invoiceNumber: 'INV-2024-001',
    type: 'sales',
    customerId: 'cust-001',
    date: '2024-11-01',
    dueDate: '2024-12-01',
    items: [
      {
        id: 'item-1',
        description: 'Web Design Services',
        quantity: 40,
        unitPrice: 150,
        total: 6000,
      },
      {
        id: 'item-2',
        description: 'Development Hours',
        quantity: 80,
        unitPrice: 100,
        total: 8000,
      },
    ],
    subtotal: 14000,
    tax: 2520,
    total: 16520,
    status: 'sent',
    notes: 'Payment terms: Net 30',
    createdAt: '2024-11-01',
  },
  {
    id: 'inv-002',
    invoiceNumber: 'INV-2024-002',
    type: 'sales',
    customerId: 'cust-002',
    date: '2024-11-05',
    dueDate: '2024-11-20',
    items: [
      {
        id: 'item-3',
        description: 'Cloud Infrastructure Setup',
        quantity: 1,
        unitPrice: 5000,
        total: 5000,
      },
      {
        id: 'item-4',
        description: 'Monthly Support',
        quantity: 1,
        unitPrice: 1000,
        total: 1000,
      },
    ],
    subtotal: 6000,
    tax: 1080,
    total: 7080,
    status: 'paid',
    notes: '',
    createdAt: '2024-11-05',
  },
  {
    id: 'inv-003',
    invoiceNumber: 'INV-2024-003',
    type: 'purchase',
    customerId: 'cust-003',
    date: '2024-11-08',
    dueDate: '2024-11-15',
    items: [
      {
        id: 'item-5',
        description: 'Software Licenses (Annual)',
        quantity: 5,
        unitPrice: 500,
        total: 2500,
      },
    ],
    subtotal: 2500,
    tax: 450,
    total: 2950,
    status: 'overdue',
    notes: '',
    createdAt: '2024-11-08',
  },
  {
    id: 'inv-004',
    invoiceNumber: 'INV-2024-004',
    type: 'sales',
    customerId: 'cust-004',
    date: '2024-11-12',
    dueDate: '2024-12-12',
    items: [
      {
        id: 'item-6',
        description: 'Consulting Services',
        quantity: 20,
        unitPrice: 250,
        total: 5000,
      },
    ],
    subtotal: 5000,
    tax: 900,
    total: 5900,
    status: 'draft',
    notes: 'Pending client approval',
    createdAt: '2024-11-12',
  },
]
