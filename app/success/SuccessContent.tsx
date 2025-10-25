// app/success/SuccessContent.tsx
'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { CheckCircle, Package, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function SuccessContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // You can verify the session with your backend here if needed
    if (sessionId) {
      setTimeout(() => setLoading(false), 1000)
    } else {
      setLoading(false)
    }
  }, [sessionId])

  if (loading) {
    return (
      <div className="min-h-screen bg-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-pink-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Processing your order...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-pink-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
        <div className="mb-6">
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Payment Successful!
          </h1>
          <p className="text-gray-600">
            Thank you for your purchase
          </p>
        </div>

        <div className="bg-pink-50 rounded-xl p-6 mb-6">
          <Package className="w-12 h-12 text-pink-600 mx-auto mb-3" />
          <p className="text-gray-800 font-semibold mb-2">
            Your order is confirmed
          </p>
          <p className="text-sm text-gray-600">
            We've sent a confirmation email with your order details.
            Your items will be shipped soon!
          </p>
          {sessionId && (
            <p className="text-xs text-gray-500 mt-3">
              Order ID: {sessionId.slice(0, 20)}...
            </p>
          )}
        </div>

        <Link href="/">
          <button className="w-full bg-pink-600 hover:bg-pink-500 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            Continue Shopping
          </button>
        </Link>
      </div>
    </div>
  )
}