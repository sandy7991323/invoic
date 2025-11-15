import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import { Topbar } from '../components/common/Topbar'
import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { FormInput, Select } from '../components/common/FormInput'
import { useAppContext } from '../context/store'
import { generateId } from '../utils/helpers'
import { Invoice, InvoiceItem } from '../mocks/data'

// Extended Invoice Item with GST fields
interface GSTInvoiceItem extends InvoiceItem {
  hsnCode: string
  cgstRate: number
  sgstRate: number
  cgstAmount: number
  sgstAmount: number
  taxableAmount: number
}

export const CreateInvoice: React.FC = () => {
  const navigate = useNavigate()
  const { state, dispatch } = useAppContext()

  const [formData, setFormData] = useState({
    type: 'sales' as 'sales' | 'purchase',
    customerId: '',
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    notes: '',
    placeOfSupply: '09-Uttar Pradesh',
    // Seller details
    sellerGSTIN: '09ABTFM1737A1Z7',
    // Payment
    paymentMode: 'Cash',
    received: 0,
  })

  const [items, setItems] = useState<GSTInvoiceItem[]>([
    {
      id: generateId('item'),
      description: '',
      quantity: 1,
      unitPrice: 0,
      total: 0,
      hsnCode: '',
      cgstRate: 9,
      sgstRate: 9,
      cgstAmount: 0,
      sgstAmount: 0,
      taxableAmount: 0,
    },
  ])

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target
    const newValue = type === 'number' ? parseFloat(value) || 0 : value
    setFormData((prev) => ({ ...prev, [name]: newValue }))
  }

  const handleItemChange = (index: number, field: string, value: any) => {
    const newItems = [...items]
    const item = newItems[index]

    if (field === 'quantity' || field === 'unitPrice') {
      item[field as keyof GSTInvoiceItem] = parseFloat(value) || 0
      // Calculate taxable amount
      item.taxableAmount = item.quantity * item.unitPrice
      // Calculate GST
      item.cgstAmount = (item.taxableAmount * item.cgstRate) / 100
      item.sgstAmount = (item.taxableAmount * item.sgstRate) / 100
      // Calculate total with GST
      item.total = item.taxableAmount + item.cgstAmount + item.sgstAmount
    } else if (field === 'cgstRate' || field === 'sgstRate') {
      item[field as keyof GSTInvoiceItem] = parseFloat(value) || 0
      // Recalculate GST amounts
      item.cgstAmount = (item.taxableAmount * item.cgstRate) / 100
      item.sgstAmount = (item.taxableAmount * item.sgstRate) / 100
      item.total = item.taxableAmount + item.cgstAmount + item.sgstAmount
    } else {
      item[field as keyof GSTInvoiceItem] = value
    }

    setItems(newItems)
  }

  const addItem = () => {
    setItems([
      ...items,
      {
        id: generateId('item'),
        description: '',
        quantity: 1,
        unitPrice: 0,
        total: 0,
        hsnCode: '',
        cgstRate: 9,
        sgstRate: 9,
        cgstAmount: 0,
        sgstAmount: 0,
        taxableAmount: 0,
      },
    ])
  }

  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index))
    }
  }

  const calculateTotals = () => {
    const subtotal = items.reduce((sum, item) => sum + item.taxableAmount, 0)
    const totalCGST = items.reduce((sum, item) => sum + item.cgstAmount, 0)
    const totalSGST = items.reduce((sum, item) => sum + item.sgstAmount, 0)
    const totalTax = totalCGST + totalSGST
    const total = subtotal + totalTax
    const receivedAmount = typeof formData.received === 'number' ? formData.received : parseFloat(formData.received) || 0
    const balance = total - receivedAmount

    return { subtotal, totalCGST, totalSGST, totalTax, total, balance, receivedAmount }
  }

  const { subtotal, totalCGST, totalSGST, totalTax, total, balance, receivedAmount } = calculateTotals()

  const numberToWords = (num: number): string => {
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']

    if (num === 0) return 'Zero'
    if (num < 10) return ones[num]
    if (num < 20) return teens[num - 10]
    if (num < 100) return tens[Math.floor(num / 10)] + ' ' + ones[num % 10]
    if (num < 1000) return ones[Math.floor(num / 100)] + ' Hundred ' + numberToWords(num % 100)
    if (num < 100000) return numberToWords(Math.floor(num / 1000)) + ' Thousand ' + numberToWords(num % 1000)
    if (num < 10000000) return numberToWords(Math.floor(num / 100000)) + ' Lakh ' + numberToWords(num % 100000)
    return numberToWords(Math.floor(num / 10000000)) + ' Crore ' + numberToWords(num % 10000000)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.customerId) {
      alert('Please select a customer')
      return
    }

    if (items.length === 0 || items.some(item => !item.description || item.taxableAmount === 0)) {
      alert('Please add at least one valid item with price')
      return
    }

    const newInvoice: Invoice = {
      id: generateId('inv'),
      invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
      type: formData.type,
      customerId: formData.customerId,
      date: formData.date,
      dueDate: formData.dueDate,
      items,
      subtotal,
      tax: totalTax,
      total,
      status: 'draft',
      notes: formData.notes,
      createdAt: new Date().toISOString().split('T')[0],
      // GST specific fields
      placeOfSupply: formData.placeOfSupply,
      sellerGSTIN: formData.sellerGSTIN,
      paymentMode: formData.paymentMode,
      received: receivedAmount,
      balance,
      totalCGST,
      totalSGST,
    }

    dispatch({ type: 'ADD_INVOICE', payload: newInvoice })
    navigate('/invoices')
  }

  const amountInWords = numberToWords(Math.floor(total)).trim() + ' Rupees only'

  return (
    <div>
      <Topbar title="Create GST Invoice" />

      <div className="p-6 max-w-5xl">
        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Invoice Header */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Select
                label="Invoice Type"
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                options={[
                  { value: 'sales', label: 'Sales Invoice' },
                  { value: 'purchase', label: 'Purchase Invoice' },
                ]}
              />
              <Select
                label="Customer *"
                name="customerId"
                value={formData.customerId}
                onChange={handleInputChange}
                options={state.customers.map((c) => ({ value: c.id, label: c.name }))}
                required
              />
              <FormInput
                label="Date *"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleInputChange}
                required
              />
              <FormInput
                label="Due Date *"
                name="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={handleInputChange}
                required
              />
            </div>

            {/* GST Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-blue-50 rounded-lg">
              <FormInput
                label="Place of Supply"
                name="placeOfSupply"
                value={formData.placeOfSupply}
                onChange={handleInputChange}
              />
              <FormInput
                label="Seller GSTIN"
                name="sellerGSTIN"
                value={formData.sellerGSTIN}
                onChange={handleInputChange}
              />
              <Select
                label="Payment Mode"
                name="paymentMode"
                value={formData.paymentMode}
                onChange={handleInputChange}
                options={[
                  { value: 'Cash', label: 'Cash' },
                  { value: 'Online', label: 'Online' },
                  { value: 'Cheque', label: 'Cheque' },
                  { value: 'UPI', label: 'UPI' },
                ]}
              />
            </div>

            {/* Items Table with GST */}
            <div className="border border-gray-300 rounded-lg overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold border-r">Description *</th>
                    <th className="px-3 py-2 text-center font-semibold border-r w-24">HSN Code</th>
                    <th className="px-3 py-2 text-center font-semibold border-r w-16">Qty *</th>
                    <th className="px-3 py-2 text-right font-semibold border-r w-24">Price *</th>
                    <th className="px-3 py-2 text-right font-semibold border-r w-24">Taxable Amt</th>
                    <th className="px-3 py-2 text-center font-semibold border-r w-20">CGST %</th>
                    <th className="px-3 py-2 text-right font-semibold border-r w-24">CGST ₹</th>
                    <th className="px-3 py-2 text-center font-semibold border-r w-20">SGST %</th>
                    <th className="px-3 py-2 text-right font-semibold border-r w-24">SGST ₹</th>
                    <th className="px-3 py-2 text-right font-semibold border-r w-24">Total</th>
                    <th className="px-3 py-2 text-center font-semibold w-12"></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, idx) => (
                    <tr key={item.id} className="border-t">
                      <td className="px-3 py-2 border-r">
                        <input
                          type="text"
                          placeholder="Item description"
                          value={item.description}
                          onChange={(e) => handleItemChange(idx, 'description', e.target.value)}
                          className="w-full px-2 py-1 border rounded focus:ring-2 focus:ring-blue-500"
                          required
                        />
                      </td>
                      <td className="px-3 py-2 border-r">
                        <input
                          type="text"
                          placeholder="HSN"
                          value={item.hsnCode}
                          onChange={(e) => handleItemChange(idx, 'hsnCode', e.target.value)}
                          className="w-full px-2 py-1 border rounded text-center"
                        />
                      </td>
                      <td className="px-3 py-2 border-r">
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(idx, 'quantity', e.target.value)}
                          className="w-full px-2 py-1 border rounded text-center"
                          min="1"
                          required
                        />
                      </td>
                      <td className="px-3 py-2 border-r">
                        <input
                          type="number"
                          value={item.unitPrice}
                          onChange={(e) => handleItemChange(idx, 'unitPrice', e.target.value)}
                          className="w-full px-2 py-1 border rounded text-right"
                          min="0"
                          step="0.01"
                          required
                        />
                      </td>
                      <td className="px-3 py-2 text-right font-medium border-r">
                        ₹{item.taxableAmount.toFixed(2)}
                      </td>
                      <td className="px-3 py-2 border-r">
                        <input
                          type="number"
                          value={item.cgstRate}
                          onChange={(e) => handleItemChange(idx, 'cgstRate', e.target.value)}
                          className="w-full px-2 py-1 border rounded text-center"
                          min="0"
                          max="100"
                          step="0.1"
                        />
                      </td>
                      <td className="px-3 py-2 text-right font-medium border-r">
                        ₹{item.cgstAmount.toFixed(2)}
                      </td>
                      <td className="px-3 py-2 border-r">
                        <input
                          type="number"
                          value={item.sgstRate}
                          onChange={(e) => handleItemChange(idx, 'sgstRate', e.target.value)}
                          className="w-full px-2 py-1 border rounded text-center"
                          min="0"
                          max="100"
                          step="0.1"
                        />
                      </td>
                      <td className="px-3 py-2 text-right font-medium border-r">
                        ₹{item.sgstAmount.toFixed(2)}
                      </td>
                      <td className="px-3 py-2 text-right font-bold border-r">
                        ₹{item.total.toFixed(2)}
                      </td>
                      <td className="px-3 py-2 text-center">
                        <button
                          type="button"
                          onClick={() => removeItem(idx)}
                          className="text-red-600 hover:text-red-800"
                          disabled={items.length === 1}
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Button type="button" variant="secondary" onClick={addItem}>
              + Add Item
            </Button>

            {/* GST Totals Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Amount in Words */}
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-700 mb-2">Amount in Words:</h3>
                <p className="text-sm text-gray-600">{amountInWords}</p>
                
                <div className="mt-4">
                  <FormInput
                    label="Amount Received"
                    name="received"
                    type="number"
                    value={formData.received}
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              {/* Totals */}
              <div className="p-4 border-2 border-gray-300 rounded-lg bg-white">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Taxable Amount:</span>
                    <span className="font-medium">₹ {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total CGST:</span>
                    <span className="font-medium">₹ {totalCGST.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total SGST:</span>
                    <span className="font-medium">₹ {totalSGST.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm border-t pt-2">
                    <span className="text-gray-600">Total Tax:</span>
                    <span className="font-medium">₹ {totalTax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t-2 pt-2">
                    <span>Invoice Total:</span>
                    <span className="text-blue-600">₹ {total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm mt-2">
                    <span className="text-gray-600">Received:</span>
                    <span className="font-medium text-green-600">₹ {receivedAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold">
                    <span className="text-gray-700">Balance Due:</span>
                    <span className="text-red-600">₹ {balance.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Terms & Conditions / Notes
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Add payment terms, notes, or conditions..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                rows={3}
              />
            </div>

            {/* Form Actions */}
            <div className="flex gap-3 pt-4 border-t-2 border-gray-200">
              <Button type="submit" variant="primary">
                Create GST Invoice
              </Button>
              <Button type="button" variant="secondary" onClick={() => navigate('/invoices')}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}