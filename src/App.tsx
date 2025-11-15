import React, { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AppProvider } from './context/store'
import { Sidebar } from './components/common/Sidebar'
import { Routes_App } from './routes'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <AppProvider>
      <BrowserRouter>
        <div className="flex h-screen bg-gray-50">
          {/* Sidebar */}
          <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-auto">
              <Routes_App />
            </div>
          </div>
        </div>
      </BrowserRouter>
    </AppProvider>
  )
}

export default App
