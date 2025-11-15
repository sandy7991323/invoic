import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search } from 'lucide-react'
import { Topbar } from '../components/common/Topbar'
import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { Table } from '../components/common/Table'
import { useAppContext } from '../context/store'
import { formatDate } from '../utils/helpers'

export const CustomersList: React.FC = () => {
  const { state } = useAppContext()
  const [searchTerm, setSearchTerm] = useState('')

  // Filter customers based on search
  const filteredCustomers = state.customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const columns = [
    { key: 'name' as const, label: 'Name' },
    { key: 'email' as const, label: 'Email' },
    { key: 'phone' as const, label: 'Phone' },
    {
      key: 'id' as const,
      label: 'Total Invoices',
      render: (value: any) => {
        const count = state.invoices.filter((i) => i.customerId === value).length
        return count
      },
    },
    {
      key: 'createdAt' as const,
      label: 'Member Since',
      render: (value: any) => formatDate(value),
    },
  ]

  return (
    <div>
      <Topbar title="Customers" />

      <div className="p-6 space-y-6">
        {/* Header with Add Button */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Link to="/customers/new">
            <Button variant="primary" size="md">
              <Plus size={18} className="inline mr-2" />
              Add Customer
            </Button>
          </Link>
        </div>

        {/* Customers Table */}
        <Card>
          <Table<any>
            data={filteredCustomers}
            columns={columns}
            onRowClick={(row) => {
              // Navigate to customer detail page
              window.location.href = `/customers/${row.id}`
            }}
          />
        </Card>
      </div>
    </div>
  )
}
