# Invoice Management System

A modern, production-ready invoice management application built with React, TypeScript, Vite, and TailwindCSS.

## Features

- 📊 **Dashboard** - Overview with quick stats and key metrics
- 📄 **Invoice Management** - Create, view, and manage sales and purchase invoices
- 👥 **Customer Management** - Maintain customer information and relationships
- 🔍 **Search & Filter** - Find invoices and customers quickly
- 🖨️ **Print Invoice** - Print-friendly invoice view with CSS media support
- 📱 **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- 🎨 **Modern UI** - Clean, professional interface with TailwindCSS
- ⚡ **Fast Performance** - Built with Vite for rapid development and fast builds

## Tech Stack

- **Frontend Framework**: React 18+
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **Routing**: React Router v6
- **Icons**: Lucide React
- **State Management**: React Context + useReducer

## Project Structure

```
invoice-management/
├── src/
│   ├── components/
│   │   └── common/
│   │       ├── Sidebar.tsx          # Collapsible navigation sidebar
│   │       ├── Topbar.tsx           # Header with user profile
│   │       ├── Button.tsx           # Reusable button component
│   │       ├── Card.tsx             # Card and stat card components
│   │       ├── Table.tsx            # Generic table component
│   │       ├── Modal.tsx            # Modal dialog component
│   │       └── FormInput.tsx        # Form input, select, textarea
│   ├── pages/
│   │   ├── Dashboard.tsx            # Dashboard overview
│   │   ├── InvoicesList.tsx         # Invoices list with filters
│   │   ├── InvoiceDetail.tsx        # Invoice detail & print
│   │   ├── CreateInvoice.tsx        # Create/edit invoice form
│   │   ├── CustomersList.tsx        # Customers list
│   │   └── CustomerDetail.tsx       # Customer detail/edit
│   ├── context/
│   │   └── store.tsx                # Global state with Context + useReducer
│   ├── mocks/
│   │   └── data.ts                  # Mock customers and invoices
│   ├── utils/
│   │   └── helpers.ts               # Utility functions
│   ├── App.tsx                      # Main app component
│   ├── routes.tsx                   # Route definitions
│   ├── main.tsx                     # Entry point
│   └── index.css                    # Global styles
├── index.html                       # HTML template
├── package.json                     # Dependencies and scripts
├── tsconfig.json                    # TypeScript config
├── vite.config.ts                   # Vite config
├── tailwind.config.js               # Tailwind CSS config
├── postcss.config.js                # PostCSS config
└── README.md                        # This file
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm or yarn

### Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Start development server**:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Available Routes

- `/dashboard` - Dashboard with stats overview
- `/invoices` - List all invoices with filters by type
- `/invoices/new` - Create a new invoice
- `/invoices/:id` - View invoice details and print
- `/customers` - List all customers
- `/customers/:id` - View and edit customer details

## Key Components

### Sidebar
- Fixed navigation with collapsible menu on mobile
- Dashboard, Invoices, and Customers sections
- Expandable submenu for invoice types

### Topbar
- Page title display
- User profile section
- Print-hidden on print view

### Table
- Generic reusable table with custom column rendering
- Clickable rows for navigation
- Empty state handling

### Form Components
- `FormInput` - Text input with error states
- `Select` - Dropdown with option mapping
- `TextArea` - Multi-line text input
- Built-in validation support

## State Management

The app uses React Context + useReducer for global state:

```typescript
// Store structure
{
  customers: Customer[]
  invoices: Invoice[]
}

// Actions
- ADD_CUSTOMER / UPDATE_CUSTOMER / DELETE_CUSTOMER
- ADD_INVOICE / UPDATE_INVOICE / DELETE_INVOICE
```

Access state with:
```typescript
const { state, dispatch } = useAppContext()
```

## Mock Data

The app includes mock data for 4 customers and 4 invoices (both sales and purchase types). Located in `src/mocks/data.ts`.

To replace with real API:

1. **Create API service** (`src/services/api.ts`):
```typescript
export const fetchInvoices = async () => {
  const res = await fetch('/api/invoices')
  return res.json()
}
```

2. **Update store** to use API instead of mock data:
```typescript
useEffect(() => {
  fetchInvoices().then(data => {
    dispatch({ type: 'SET_INVOICES', payload: data })
  })
}, [])
```

## Features Guide

### Create Invoice
- Select invoice type (Sales/Purchase)
- Choose customer
- Add multiple line items
- Auto-calculates totals with 18% tax
- Optional notes/payment terms

### View Invoice
- Detailed invoice display
- Print button for print-friendly view
- Status badges (Draft, Sent, Paid, Overdue)
- Customer and billing information

### Search & Filter
- Customer list: Search by name or email
- Invoice list: Filter by type and search by invoice number/customer

### Print
- Click "Print" button on invoice detail
- Uses CSS print media queries
- Hides UI controls, shows print layout

## Styling

The project uses TailwindCSS utility classes exclusively. Key utility patterns:

- **Spacing**: `p-6`, `mb-4`, `gap-3`
- **Colors**: `bg-blue-600`, `text-gray-900`, `border-gray-200`
- **Responsive**: `md:grid-cols-2`, `lg:grid-cols-5`
- **States**: `hover:bg-gray-100`, `focus:ring-2`
- **Print**: `print-hidden`, `print-only` custom utilities

## Utility Functions

Located in `src/utils/helpers.ts`:

- `formatDate(dateString)` - Format date to readable string
- `formatCurrency(amount)` - Format number as USD currency
- `generateId(prefix)` - Generate unique IDs
- `getStatusColor(status)` - Get badge color for status
- `capitalize(str)` - Capitalize first letter
- `formatInvoiceType(type)` - Format invoice type label

## Future Enhancements

- [ ] Real API integration
- [ ] User authentication
- [ ] Invoice PDF export
- [ ] Email notifications
- [ ] Multi-currency support
- [ ] Advanced reporting
- [ ] Recurring invoices
- [ ] Payment tracking
- [ ] Expense tracking
- [ ] Tax rate management

## Performance

- Fast builds with Vite
- Tree-shaking for smaller bundle
- Lazy loading ready (can add `React.lazy`)
- Optimized TailwindCSS (purges unused styles in production)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Contributing

1. Create feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open Pull Request

## Support

For issues or questions, please open an GitHub issue or contact the development team.

---

**Built with ❤️ using React + TypeScript + TailwindCSS**
