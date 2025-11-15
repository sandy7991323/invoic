import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search } from 'lucide-react'
import { Topbar } from '../components/common/Topbar'
import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { Table } from '../components/common/Table'
import { useAppContext } from '../context/store'
import { formatDate, formatCurrency, getStatusColor, capitalize } from '../utils/helpers'

export const InvoicesList: React.FC = () => {
  const { state } = useAppContext()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<'all' | 'sales' | 'purchase'>('all')

  // Filter invoices
  let filteredInvoices = state.invoices.filter((inv) => {
    const matchesSearch =
      inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      state.customers
        .find((c) => c.id === inv.customerId)
        ?.name.toLowerCase()
        .includes(searchTerm.toLowerCase())

    const matchesType = filterType === 'all' || inv.type === filterType

    return matchesSearch && matchesType
  })

  const columns = [
    { key: 'invoiceNumber' as const, label: 'Invoice #' },
    {
      key: 'customerId' as const,
      label: 'Customer',
      render: (value: any) => {
        const customer = state.customers.find((c) => c.id === value)
        return customer?.name || 'Unknown'
      },
    },
    {
      key: 'date' as const,
      label: 'Date',
      render: (value: any) => formatDate(value),
    },
    {
      key: 'total' as const,
      label: 'Amount',
      render: (value: any) => formatCurrency(value),
    },
    {
      key: 'status' as const,
      label: 'Status',
      render: (value: any) => (
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(value)}`}>
          {capitalize(value)}
        </span>
      ),
    },
  ]

  return (
    <div>
      <Topbar title="Invoices" />

      <div className="p-6 space-y-6">
        {/* Filters and Add Button */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search invoices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as 'all' | 'sales' | 'purchase')}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="sales">Sales Invoices</option>
              <option value="purchase">Purchase Invoices</option>
            </select>
          </div>
          <Link to="/invoices/new">
            <Button variant="primary" size="md">
              <Plus size={18} className="inline mr-2" />
              New Invoice
            </Button>
          </Link>
        </div>

        {/* Invoices Table */}
        <Card>
          <Table<any>
            data={filteredInvoices}
            columns={columns}
            onRowClick={(row) => {
              window.location.href = `/invoices/${row.id}`
            }}
          />
        </Card>
      </div>
    </div>
  )
}
