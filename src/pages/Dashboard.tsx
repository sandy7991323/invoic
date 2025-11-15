import React from 'react'
import { Topbar } from '../components/common/Topbar'
import { Card, StatCard } from '../components/common/Card'
import { useAppContext } from '../context/store'

export const Dashboard: React.FC = () => {
  const { state } = useAppContext()

  // Calculate stats
  const totalInvoices = state.invoices.length
  const paidInvoices = state.invoices.filter((i) => i.status === 'paid').length
  const pendingInvoices = state.invoices.filter((i) => i.status === 'sent').length
  const overdueInvoices = state.invoices.filter((i) => i.status === 'overdue').length
  const totalRevenue = state.invoices
    .filter((i) => i.status === 'paid')
    .reduce((sum, i) => sum + i.total, 0)

  return (
    <div>
      <Topbar title="Dashboard" />

      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard
            label="Total Invoices"
            value={totalInvoices}
            icon="📊"
            color="blue"
          />
          <StatCard label="Paid" value={paidInvoices} icon="✓" color="green" />
          <StatCard label="Pending" value={pendingInvoices} icon="⏳" color="orange" />
          <StatCard label="Overdue" value={overdueInvoices} icon="⚠️" color="red" />
          <StatCard
            label="Total Revenue"
            value={`$${(totalRevenue / 1000).toFixed(1)}k`}
            icon="💰"
            color="green"
          />
        </div>

        {/* Welcome Card */}
        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Welcome back!</h2>
          <p className="text-gray-600">
            You have {pendingInvoices} pending invoices and {overdueInvoices} overdue
            invoices that need attention.
          </p>
        </Card>

        {/* Quick Links */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <a
              href="/invoices"
              className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <p className="font-medium text-blue-900">View Invoices</p>
            </a>
            <a
              href="/invoices/new"
              className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
            >
              <p className="font-medium text-green-900">Create Invoice</p>
            </a>
            <a
              href="/customers"
              className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
            >
              <p className="font-medium text-purple-900">Manage Customers</p>
            </a>
            <a
              href="/customers"
              className="p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
            >
              <p className="font-medium text-orange-900">Add Customer</p>
            </a>
          </div>
        </Card>
      </div>
    </div>
  )
}
