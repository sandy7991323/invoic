# Quick Start Guide

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Then open `http://localhost:5173` in your browser.

## First Steps

### Explore the Dashboard
- Visit `/dashboard` to see the overview with stats
- View total invoices, paid, pending, and overdue counts
- See revenue summary

### Try Creating an Invoice
1. Click "New Invoice" in the sidebar
2. Select invoice type (Sales or Purchase)
3. Choose a customer from the dropdown
4. Add line items (description, quantity, unit price)
5. System auto-calculates totals with 18% tax
6. Click "Create Invoice"

### View Invoice Details
1. Go to Invoices list
2. Click any invoice row
3. Click "Print" button for print-friendly view
4. Use browser print (Ctrl+P or Cmd+P)

### Manage Customers
1. Navigate to Customers section
2. Search by name or email
3. Click customer row to edit
4. See invoice count for each customer

## Navigation

**Sidebar Menu:**
- 📊 **Dashboard** - Overview and stats
- 📄 **Invoices**
  - All Invoices - View and filter invoices
  - New Invoice - Create new invoice
- 👥 **Customers** - Manage customer information

## Features Demo

### Invoice Types
- **Sales Invoice**: Track revenue from customers
- **Purchase Invoice**: Track expenses from suppliers

### Invoice Statuses
- 🔘 **Draft** - Not yet sent
- 📤 **Sent** - Sent to customer
- ✅ **Paid** - Payment received
- ⚠️ **Overdue** - Payment past due
- ❌ **Cancelled** - Cancelled invoice

### Search & Filter
- **Invoices**: Search by invoice number or customer name, filter by type
- **Customers**: Search by name or email

## Mock Data

Pre-loaded customers:
- Acme Corporation (US)
- Global Tech Solutions (US)
- Creative Minds Ltd (UK)
- NextGen Industries (Germany)

Pre-loaded invoices:
- Mix of sales and purchase invoices
- Various statuses for testing
- Multiple line items per invoice

## Customization

### Change Colors
Edit `tailwind.config.js` or modify className colors in components.

### Add New Fields
1. Update interface in `src/mocks/data.ts`
2. Update forms in page components
3. Update context store if needed

### Connect to Real API
1. Create `src/services/api.ts` with API calls
2. Replace mock data fetching in `src/context/store.tsx`
3. Update pages to use API responses

## Build for Production

```bash
npm run build
```

Creates optimized bundle in `dist/` folder.

Preview production build:
```bash
npm run preview
```

## Browser DevTools

Open browser DevTools (F12) to:
- Inspect React components
- Check state with React DevTools extension
- Review TailwindCSS classes
- Debug any issues

## Common Tasks

### Create New Page
1. Create file: `src/pages/NewPage.tsx`
2. Add route: `src/routes.tsx`
3. Update Sidebar menu: `src/components/common/Sidebar.tsx`

### Add New Column to Table
1. Update `columns` array in page component
2. Add render function if needed for formatting

### Change Print Layout
Edit CSS in `src/index.css` print media queries section.

### Modify Form Validation
Update form submission handlers in page components.

## Troubleshooting

**Port 5173 already in use?**
```bash
npm run dev -- --port 3000
```

**Tailwind styles not applying?**
- Restart dev server
- Check class names are in `content` paths in `tailwind.config.js`

**Components not rendering?**
- Ensure AppProvider wraps app in `App.tsx`
- Check route path matches URL

**Mock data not showing?**
- Verify `src/mocks/data.ts` is imported in `src/context/store.tsx`
- Check browser console for errors

## Project Statistics

- **Total Files**: 22+
- **Components**: 7 common components
- **Pages**: 6 pages
- **Lines of Code**: ~1500+
- **TypeScript**: Fully typed
- **Mobile Responsive**: Yes
- **Dark Mode Ready**: (Can be added to Tailwind config)

## Next Steps

1. ✅ Explore the current app
2. 🔄 Replace mock data with API calls
3. 🔐 Add user authentication
4. 📧 Implement email notifications
5. 📊 Add advanced reporting
6. 💾 Add data persistence
7. 🎨 Customize branding

## Support Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vitejs.dev)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [React Router Documentation](https://reactrouter.com)

---

**Ready to build? Happy coding! 🚀**
