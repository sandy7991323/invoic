import React from 'react'
import { Menu, X, LogOut } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

interface SidebarProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const [expandedMenu, setExpandedMenu] = useState<string | null>('invoices')

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      href: '/dashboard',
      icon: '📊',
    },
    {
      id: 'invoices',
      label: 'Invoices',
      icon: '📄',
      submenu: [
        { id: 'invoices-list', label: 'All Invoices', href: '/invoices' },
        { id: 'invoices-new', label: 'New Invoice', href: '/invoices/new' },
      ],
    },
    {
      id: 'customers',
      label: 'Customers',
      href: '/customers',
      icon: '👥',
    },
  ]

  const toggleMenu = (id: string) => {
    setExpandedMenu(expandedMenu === id ? null : id)
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-blue-600 text-white md:hidden"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-screen w-64 bg-gray-900 text-white shadow-lg transform transition-transform duration-300 ease-in-out z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:static md:duration-0`}
      >
        {/* Sidebar Header */}
        <div className="border-b border-gray-700 p-6">
          <h1 className="text-2xl font-bold text-blue-400">Invoice</h1>
          <p className="text-xs text-gray-400 mt-1">Management System</p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 py-6">
          <div className="space-y-2">
            {menuItems.map((item) => (
              <div key={item.id}>
                {item.submenu ? (
                  <>
                    <button
                      onClick={() => toggleMenu(item.id)}
                      className="w-full flex items-center justify-between px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{item.icon}</span>
                        <span className="font-medium">{item.label}</span>
                      </div>
                      <span
                        className={`transition-transform ${
                          expandedMenu === item.id ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                    </button>
                    {expandedMenu === item.id && (
                      <div className="mt-2 ml-4 space-y-1">
                        {item.submenu.map((subitem) => (
                          <Link
                            key={subitem.id}
                            to={subitem.href}
                            onClick={() => setIsOpen(false)}
                            className="block px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
                          >
                            {subitem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.href!}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </Link>
                )}
              </div>
            ))}
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-gray-700 p-4">
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors text-left">
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
