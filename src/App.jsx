import { useState } from 'react'
import EmailFinder from './components/EmailFinder'


function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Company Email Finder
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find employee email addresses for any company using AI-powered web search
          </p>
        </header>
        
        <EmailFinder />
      </div>
    </div>
  )
}

export default App
