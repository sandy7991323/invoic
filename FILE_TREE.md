```
invoice-management/
│
├── 📋 Configuration & Setup
│   ├── index.html                          # HTML template
│   ├── package.json                        # Dependencies & scripts
│   ├── tsconfig.json                       # TypeScript configuration
│   ├── tsconfig.node.json                  # TypeScript Node config
│   ├── vite.config.ts                      # Vite build configuration
│   ├── tailwind.config.js                  # Tailwind CSS configuration
│   ├── postcss.config.js                   # PostCSS configuration
│   └── .gitignore                          # Git ignore rules
│
├── 📚 Documentation
│   ├── README.md                           # Main documentation
│   ├── QUICK_START.md                      # Quick start guide
│   └── ARCHITECTURE.md                     # Architecture & structure
│
└── 📁 src/
    ├── 📄 Main Application Files
    │   ├── main.tsx                        # React entry point
    │   ├── App.tsx                         # Root component
    │   ├── routes.tsx                      # Route definitions
    │   └── index.css                       # Global styles & Tailwind
    │
    ├── 📁 components/                      # Reusable UI Components
    │   └── 📁 common/
    │       ├── Sidebar.tsx                 # Navigation sidebar
    │       │   ├─ Fixed on desktop
    │       │   ├─ Collapsible on mobile
    │       │   └─ Menu with submenus
    │       │
    │       ├── Topbar.tsx                  # Header component
    │       │   ├─ Page title
    │       │   └─ User profile
    │       │
    │       ├── Button.tsx                  # Reusable button
    │       │   ├─ Variants (primary, secondary, danger, success)
    │       │   ├─ Sizes (sm, md, lg)
    │       │   └─ Loading state
    │       │
    │       ├── Card.tsx                    # Card containers
    │       │   ├─ Card (base)
    │       │   └─ StatCard (with icon & value)
    │       │
    │       ├── Table.tsx                   # Generic table
    │       │   ├─ TypeScript generics
    │       │   ├─ Custom column rendering
    │       │   └─ Row click handlers
    │       │
    │       ├── Modal.tsx                   # Modal dialog
    │       │   ├─ Overlay
    │       │   ├─ Title & close button
    │       │   └─ Z-index management
    │       │
    │       └── FormInput.tsx               # Form controls
    │           ├─ FormInput (text)
    │           ├─ Select (dropdown)
    │           └─ TextArea (multiline)
    │
    ├── 📁 pages/                           # Page Components
    │   ├── Dashboard.tsx                   # Dashboard overview
    │   │   ├─ Stats cards (5 metrics)
    │   │   ├─ Welcome card
    │   │   └─ Quick links
    │   │
    │   ├── InvoicesList.tsx                # Invoices list
    │   │   ├─ Table with 5 columns
    │   │   ├─ Search by number/customer
    │   │   ├─ Filter by type
    │   │   └─ New invoice button
    │   │
    │   ├── InvoiceDetail.tsx               # Invoice view
    │   │   ├─ Full invoice display
    │   │   ├─ Print button (window.print)
    │   │   ├─ Customer details
    │   │   ├─ Itemized table
    │   │   └─ Status badge
    │   │
    │   ├── CreateInvoice.tsx               # Invoice form
    │   │   ├─ Type selection
    │   │   ├─ Customer picker
    │   │   ├─ Dynamic items table
    │   │   ├─ Add/remove items
    │   │   ├─ Tax calculation (18%)
    │   │   └─ Notes field
    │   │
    │   ├── CustomersList.tsx               # Customers list
    │   │   ├─ Table with 5 columns
    │   │   ├─ Search by name/email
    │   │   ├─ Invoice count per customer
    │   │   └─ Add customer button
    │   │
    │   └── CustomerDetail.tsx              # Customer form
    │       ├─ Name, email, phone
    │       ├─ Address, city, country
    │       ├─ Edit existing customer
    │       └─ Create new customer
    │
    ├── 📁 context/                         # State Management
    │   └── store.tsx                       # Global store
    │       ├─ AppContext (Context API)
    │       ├─ useReducer for actions
    │       ├─ AppProvider component
    │       ├─ useAppContext hook
    │       ├─ Customer actions
    │       └─ Invoice actions
    │
    ├── 📁 mocks/                           # Mock Data
    │   └── data.ts                         # Sample data
    │       ├─ Customer interface
    │       ├─ Invoice interface
    │       ├─ InvoiceItem interface
    │       ├─ 4 Mock customers
    │       └─ 4 Mock invoices
    │
    └── 📁 utils/                           # Utility Functions
        └── helpers.ts                      # Helper functions
            ├─ formatDate()
            ├─ formatCurrency()
            ├─ generateId()
            ├─ getStatusColor()
            ├─ capitalize()
            └─ formatInvoiceType()
```

## File Organization Logic

### Components (`src/components/common/`)
- **Reusable UI elements** that appear across multiple pages
- No business logic
- Props-based configuration
- Tailwind styling

### Pages (`src/pages/`)
- **Route-based components** (one per route)
- Contains business logic
- Uses hooks and context
- Integrates with state management

### Context (`src/context/`)
- **Global state** for entire app
- CRUD operations for customers and invoices
- Actions dispatched from pages

### Utils (`src/utils/`)
- **Pure functions** with no side effects
- Formatting and transformation logic
- Reusable across components

### Mocks (`src/mocks/`)
- **TypeScript interfaces** for data types
- **Sample data** for development
- Easy to replace with API calls

## Size & Complexity

```
Tier 1: Core Files (Entry & Config)
├── main.tsx         (~10 lines)
├── App.tsx          (~20 lines)
└── routes.tsx       (~20 lines)

Tier 2: State Management
├── store.tsx        (~90 lines)
└── helpers.ts       (~60 lines)

Tier 3: Common Components
├── Sidebar.tsx      (~100 lines)
├── Button.tsx       (~30 lines)
├── Card.tsx         (~50 lines)
├── Table.tsx        (~60 lines)
├── FormInput.tsx    (~80 lines)
├── Topbar.tsx       (~25 lines)
└── Modal.tsx        (~25 lines)

Tier 4: Pages
├── Dashboard.tsx    (~80 lines)
├── InvoicesList.tsx (~100 lines)
├── InvoiceDetail.tsx(~170 lines)
├── CreateInvoice.tsx(~190 lines)
├── CustomersList.tsx(~80 lines)
└── CustomerDetail.tsx(~90 lines)

Total: ~1400+ Lines of Code
```

## Module Dependencies Flow

```
main.tsx
    ↓
App.tsx
    ├── AppProvider (store.tsx)
    ├── Sidebar.tsx
    └── Routes_App (routes.tsx)
            ├── Dashboard.tsx → StatCard, Card
            ├── InvoicesList.tsx → Table, Button, Card
            ├── InvoiceDetail.tsx → Card, Button
            ├── CreateInvoice.tsx → Card, FormInput, Select, Button
            ├── CustomersList.tsx → Table, Button, Card, FormInput
            └── CustomerDetail.tsx → Card, FormInput, Button

State Flow:
useAppContext() ← AppProvider ← store.tsx
    │
    ├── All pages dispatch actions
    ├── All pages read state
    └── Mock data → initial state
```

## Development Workflow Structure

```
User Actions
    ↓
Page Component
    ↓
useAppContext() Hook
    ↓
dispatch(Action)
    ↓
appReducer()
    ↓
State Updated
    ↓
Components Re-render
```

## Type Safety Flow

```
data.ts (Interfaces)
    ├── Customer, Invoice, InvoiceItem
    └── ↓ Used in:

store.tsx
    ├── AppState, AppAction
    └── ↓ Used in:

Pages
    ├── Type-safe state access
    └── Type-safe dispatches

Components
    ├── Props interfaces
    └── Event handlers
```
