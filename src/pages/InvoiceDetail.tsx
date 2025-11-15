import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Printer } from 'lucide-react'
import { Topbar } from '../components/common/Topbar'
import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { useAppContext } from '../context/store'
import { formatDate, formatCurrency, capitalize } from '../utils/helpers'

export const InvoiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { state } = useAppContext()

  const invoice = id ? state.invoices.find((i) => i.id === id) : null
  const customer = invoice ? state.customers.find((c) => c.id === invoice.customerId) : null

  if (!invoice || !customer) {
    return (
      <div>
        <Topbar title="Invoice Not Found" />
        <div className="p-6">
          <Button onClick={() => navigate('/invoices')}>Back to Invoices</Button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Topbar title={`Invoice ${invoice.invoiceNumber}`} />

      <div className="p-6 max-w-4xl">
        {/* Action Buttons */}
        <div className="flex gap-3 mb-6">
          <Button
            variant="secondary"
            onClick={() => navigate('/invoices')}
            className="flex items-center gap-2"
          >
            <ArrowLeft size={18} />
            Back
          </Button>
          <Button
            variant="primary"
            onClick={() => window.print()}
            className="flex items-center gap-2"
          >
            <Printer size={18} />
            Print
          </Button>
        </div>

        {/* Invoice Content */}
        <Card>
          <div className="print-hidden mb-6 pb-6 border-b border-gray-200">
            <div className="inline-block">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(invoice.status)}`}>
                {capitalize(invoice.status)}
              </span>
            </div>
          </div>

          {/* Invoice Header */}
          <div className="grid grid-cols-2 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Invoice</h2>
              <p className="text-gray-500 mt-1">{invoice.invoiceNumber}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-600">
                <span className="font-medium">Issue Date:</span> {formatDate(invoice.date)}
              </p>
              <p className="text-gray-600 mt-1">
                <span className="font-medium">Due Date:</span> {formatDate(invoice.dueDate)}
              </p>
            </div>
          </div>

          {/* Billing Information */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Bill To</p>
              <p className="font-semibold text-gray-900">{customer.name}</p>
              <p className="text-gray-600 text-sm">{customer.address}</p>
              <p className="text-gray-600 text-sm">
                {customer.city}, {customer.country}
              </p>
              <p className="text-gray-600 text-sm mt-2">{customer.email}</p>
              <p className="text-gray-600 text-sm">{customer.phone}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Invoice Details</p>
              <p className="text-gray-600">
                <span className="font-medium">Type:</span> {capitalize(invoice.type)}
              </p>
            </div>
          </div>

          {/* Items Table */}
          <div className="mb-8 border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Description
                  </th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">
                    Qty
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">
                    Unit Price
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item) => (
                  <tr key={item.id} className="border-t border-gray-200">
                    <td className="px-4 py-3 text-sm text-gray-900">{item.description}</td>
                    <td className="px-4 py-3 text-center text-sm text-gray-900">
                      {item.quantity}
                    </td>
                    <td className="px-4 py-3 text-right text-sm text-gray-900">
                      {formatCurrency(item.unitPrice)}
                    </td>
                    <td className="px-4 py-3 text-right text-sm text-gray-900">
                      {formatCurrency(item.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end mb-8">
            <div className="w-full max-w-xs">
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Subtotal:</span>
                <span className="text-gray-900">{formatCurrency(invoice.subtotal)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Tax:</span>
                <span className="text-gray-900">{formatCurrency(invoice.tax)}</span>
              </div>
              <div className="flex justify-between py-3 font-bold">
                <span className="text-gray-900">Total:</span>
                <span className="text-lg text-gray-900">{formatCurrency(invoice.total)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <div className="pt-6 border-t border-gray-200">
              <p className="text-sm font-medium text-gray-700 mb-2">Notes:</p>
              <p className="text-sm text-gray-600">{invoice.notes}</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}

function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-800',
    sent: 'bg-blue-100 text-blue-800',
    paid: 'bg-green-100 text-green-800',
    overdue: 'bg-red-100 text-red-800',
    cancelled: 'bg-gray-200 text-gray-700',
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}
