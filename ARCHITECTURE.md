# Project Structure Documentation

## Complete File Overview

```
e:\invoic/
│
├── 📁 src/
│   ├── 📁 components/
│   │   └── 📁 common/
│   │       ├── Sidebar.tsx          (248 lines) - Navigation sidebar with menu
│   │       ├── Topbar.tsx           (24 lines)  - Header with user profile
│   │       ├── Button.tsx           (37 lines)  - Reusable button
│   │       ├── Card.tsx             (52 lines)  - Card & stat card
│   │       ├── Table.tsx            (57 lines)  - Generic table
│   │       ├── Modal.tsx            (25 lines)  - Modal dialog
│   │       └── FormInput.tsx        (81 lines)  - Form controls
│   │
│   ├── 📁 pages/
│   │   ├── Dashboard.tsx            (79 lines)  - Main dashboard
│   │   ├── InvoicesList.tsx         (96 lines)  - Invoices list
│   │   ├── InvoiceDetail.tsx        (164 lines) - Invoice view & print
│   │   ├── CreateInvoice.tsx        (186 lines) - Invoice form
│   │   ├── CustomersList.tsx        (79 lines)  - Customers list
│   │   └── CustomerDetail.tsx       (88 lines)  - Customer form
│   │
│   ├── 📁 context/
│   │   └── store.tsx                (89 lines)  - Global state store
│   │
│   ├── 📁 mocks/
│   │   └── data.ts                  (164 lines) - Mock data
│   │
│   ├── 📁 utils/
│   │   └── helpers.ts               (56 lines)  - Helper functions
│   │
│   ├── App.tsx                      (21 lines)  - Root component
│   ├── routes.tsx                   (20 lines)  - Route definitions
│   ├── main.tsx                     (9 lines)   - Entry point
│   └── index.css                    (18 lines)  - Global styles
│
├── Configuration Files
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── .gitignore
│   └── README.md
```

## File Descriptions

### Core Application Files

#### `src/App.tsx`
- Main app component
- Sets up AppProvider context
- Manages sidebar state
- Renders Sidebar and Routes

#### `src/main.tsx`
- Entry point for React
- Mounts App to #root element
- Initializes React 18 with StrictMode

#### `src/routes.tsx`
- Defines all application routes
- Uses React Router v6
- Route mappings for all pages

### Components (`src/components/common/`)

#### `Sidebar.tsx`
- Collapsible navigation menu
- Mobile responsive with hamburger button
- Menu items with submenu support
- Icons for visual identification
- Auto-close on mobile after navigation

**Key Features:**
- Expandable menu sections
- Navigation to all main sections
- Mobile overlay with toggle

#### `Topbar.tsx`
- Page title display
- User profile section
- Print-hidden styling
- Responsive design

#### `Button.tsx`
- Reusable button component
- Variants: primary, secondary, danger, success
- Sizes: sm, md, lg
- Loading state support
- Disabled state handling

#### `Card.tsx`
- Base card component for content sections
- Optional hover effects
- Shadow and border styling
- StatCard for dashboard metrics

#### `Table.tsx`
- Generic table with TypeScript support
- Custom column rendering
- Click handlers for rows
- Empty state display
- Responsive overflow handling

#### `Modal.tsx`
- Modal dialog component
- Close button and overlay
- Title support
- Z-index management

#### `FormInput.tsx`
- FormInput - Text input field
- Select - Dropdown select
- TextArea - Multi-line input
- All with label, error display, and validation styling

### Pages (`src/pages/`)

#### `Dashboard.tsx`
- Overview page with stats cards
- Calculates: Total, Paid, Pending, Overdue invoices
- Quick action links
- Welcome message
- Revenue summary

**Stats Displayed:**
- Total Invoices (blue)
- Paid Count (green)
- Pending Count (orange)
- Overdue Count (red)
- Total Revenue (green)

#### `InvoicesList.tsx`
- List all invoices in table format
- Search by invoice number or customer
- Filter by type (Sales/Purchase/All)
- Clickable rows navigate to detail
- Add new invoice button

**Columns:**
- Invoice #
- Customer name
- Date
- Amount
- Status badge

#### `InvoiceDetail.tsx`
- Display invoice with all details
- Print button (window.print())
- Formatted currency and dates
- Customer information
- Itemized table
- Totals with tax calculation
- Optional notes display
- Status badge with color coding

**Print Support:**
- Uses CSS media queries
- Hides UI controls
- Print-friendly layout

#### `CreateInvoice.tsx`
- Form to create new invoice
- Select invoice type (Sales/Purchase)
- Choose customer from dropdown
- Dynamic item table
- Add/remove items functionality
- Auto-calculate totals with 18% tax
- Optional notes field
- Form validation

**Features:**
- Item description, quantity, unit price
- Real-time total calculation
- Remove item buttons
- Default dates (today + 30 days due)

#### `CustomersList.tsx`
- List all customers in table
- Search by name or email
- Add new customer button
- Click row to edit customer
- Shows invoice count per customer

**Columns:**
- Name
- Email
- Phone
- Total Invoices count
- Member Since date

#### `CustomerDetail.tsx`
- Edit/create customer form
- All customer fields (name, email, phone, address, city, country)
- Save changes to context store
- Navigate back to list
- Supports both create and edit modes

### State Management (`src/context/`)

#### `store.tsx`
- Global app state with Context API
- useReducer for state management
- Actions: ADD/UPDATE/DELETE for Customers and Invoices
- Initial state from mock data
- useAppContext hook for easy access

**State Structure:**
```typescript
{
  customers: Customer[]
  invoices: Invoice[]
}
```

**Actions:**
- ADD_CUSTOMER / UPDATE_CUSTOMER / DELETE_CUSTOMER
- ADD_INVOICE / UPDATE_INVOICE / DELETE_INVOICE

### Mock Data (`src/mocks/`)

#### `data.ts`
- TypeScript interfaces for Customer and Invoice
- InvoiceItem interface
- 4 mock customers with full details
- 4 mock invoices (mix of sales and purchase)
- Representative data for all features

**Mock Data Includes:**
- Customers from US, UK, Germany
- Sales and purchase invoices
- Various invoice statuses (draft, sent, paid, overdue)
- Multiple line items per invoice
- Tax calculations

### Utilities (`src/utils/`)

#### `helpers.ts`
Functions:
- `formatDate()` - Date to readable string
- `formatCurrency()` - Number to USD format
- `generateId()` - Create unique IDs
- `getStatusColor()` - Get badge color class
- `capitalize()` - Capitalize string
- `formatInvoiceType()` - Format type labels

### Styling (`src/index.css`)
- Tailwind directives (base, components, utilities)
- Print media queries
- Global body styling
- Custom print utilities

## Data Interfaces

### Customer
```typescript
{
  id: string
  name: string
  email: string
  phone: string
  address: string
  city: string
  country: string
  createdAt: string
}
```

### Invoice
```typescript
{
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
```

### InvoiceItem
```typescript
{
  id: string
  description: string
  quantity: number
  unitPrice: number
  total: number
}
```

## Responsive Breakpoints

Uses Tailwind CSS breakpoints:
- `sm:` - 640px
- `md:` - 768px
- `lg:` - 1024px
- `xl:` - 1280px
- `2xl:` - 1536px

Key responsive patterns:
- Sidebar: Fixed on desktop, overlay on mobile
- Grid columns: 1 col on mobile, 2+ on larger screens
- Buttons: Stack on mobile, inline on desktop
- Tables: Horizontal scroll on mobile

## Color Scheme

Professional blues and grays:
- Primary: `bg-blue-600` / `text-blue-*`
- Neutral: `bg-gray-*` / `text-gray-*`
- Success: `bg-green-*`
- Warning: `bg-orange-*`
- Danger: `bg-red-*`
- Accent: `bg-purple-*`

## Development Workflow

1. **Start dev server**: `npm run dev`
2. **Edit component**: Auto-reload with Vite HMR
3. **Add route**: Update `src/routes.tsx`
4. **Update state**: Modify `src/context/store.tsx`
5. **Test UI**: Browser at localhost:5173
6. **Build**: `npm run build` → `dist/` folder

## Adding New Pages

1. Create file in `src/pages/NewPage.tsx`
2. Import necessary components
3. Use `useAppContext()` for state
4. Add route in `src/routes.tsx`
5. Update Sidebar menu if needed

## Adding New Components

1. Create file in `src/components/common/NewComponent.tsx`
2. Define TypeScript interfaces
3. Export component
4. Import in pages as needed
5. Style with Tailwind utilities
