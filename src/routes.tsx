import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Dashboard } from './pages/Dashboard'
import { InvoicesList } from './pages/InvoicesList'
import { InvoiceDetail } from './pages/InvoiceDetail'
import { CreateInvoice } from './pages/CreateInvoice'
import { CustomersList } from './pages/CustomersList'
import { CustomerDetail } from './pages/CustomerDetail'

export const Routes_App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/invoices" element={<InvoicesList />} />
      <Route path="/invoices/new" element={<CreateInvoice />} />
      <Route path="/invoices/:id" element={<InvoiceDetail />} />
      <Route path="/customers" element={<CustomersList />} />
      <Route path="/customers/:id" element={<CustomerDetail />} />
      <Route path="/customers/new" element={<CustomerDetail />} />
    </Routes>
  )
}
