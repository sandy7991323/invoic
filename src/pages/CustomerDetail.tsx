import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Topbar } from '../components/common/Topbar'
import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { FormInput, TextArea } from '../components/common/FormInput'
import { useAppContext } from '../context/store'

export const CustomerDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { state, dispatch } = useAppContext()

  const customer = id ? state.customers.find((c) => c.id === id) : null

  const [formData, setFormData] = useState({
    name: customer?.name || '',
    email: customer?.email || '',
    phone: customer?.phone || '',
    address: customer?.address || '',
    city: customer?.city || '',
    country: customer?.country || '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (customer) {
      dispatch({
        type: 'UPDATE_CUSTOMER',
        payload: {
          ...customer,
          ...formData,
        },
      })
    }

    navigate('/customers')
  }

  return (
    <div>
      <Topbar title={customer ? `Edit - ${customer.name}` : 'Customer'} />

      <div className="p-6 max-w-2xl">
        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormInput
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <FormInput
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormInput
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
              <FormInput
                label="Country"
                name="country"
                value={formData.country}
                onChange={handleChange}
              />
            </div>

            <FormInput
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
            />

            <FormInput
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
            />

            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <Button type="submit" variant="primary">
                Save Changes
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate('/customers')}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}
