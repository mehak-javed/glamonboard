// 'use client'

// import React from 'react'
// import { useEffect, useState } from 'react'
// import { supabase } from '@/lib/supabaseClient'
// import Image from 'next/image'
// import { X, Plus, Minus, CreditCard, Building2, ShoppingBag, Truck } from 'lucide-react'

// type Product = {
//   id: string
//   name: string
//   description: string
//   image?: string
//   price?: number
// }

// type CartItem = {
//   product: Product
//   quantity: number
// }

// export default function ProductsPage() {
//   const [products, setProducts] = useState<Product[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
//   const [cart, setCart] = useState<CartItem[]>([])
//   const [selectedPayment, setSelectedPayment] = useState<'card' | 'bank'>('card')

//   const DELIVERY_FEE = 5.00

//   useEffect(() => {
//     const fetchProducts = async () => {
//       const { data, error } = await supabase
//         .from('products')
//         .select('*')
//         .order('created_at', { ascending: false })

//       if (error) {
//         console.error('Supabase fetch error:', error)
//         setError(error.message)
//       } else {
//         setProducts(data || [])
//       }
//       setLoading(false)
//     }

//     fetchProducts()
//   }, [])

//   const handleAddToCart = (product: Product) => {
//     setCart(prevCart => {
//       const existingItem = prevCart.find(item => item.product.id === product.id)
//       if (existingItem) {
//         return prevCart.map(item =>
//           item.product.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         )
//       }
//       return [...prevCart, { product, quantity: 1 }]
//     })
//     setIsCheckoutOpen(true)
//   }

//   const updateQuantity = (productId: string, newQuantity: number) => {
//     if (newQuantity <= 0) {
//       setCart(cart.filter(item => item.product.id !== productId))
//     } else {
//       setCart(cart.map(item =>
//         item.product.id === productId
//           ? { ...item, quantity: newQuantity }
//           : item
//       ))
//     }
//   }

//   const subtotal = cart.reduce((sum, item) => sum + (item.product.price || 0) * item.quantity, 0)
//   const total = subtotal + DELIVERY_FEE

//   const handleCheckout = () => {
//     alert(`Payment processed!\nTotal: €${total.toFixed(2)}\nPayment Method: ${selectedPayment === 'card' ? 'Credit Card' : 'Bank Transfer'}`)
//     setCart([])
//     setIsCheckoutOpen(false)
//   }

//   if (loading) return <div className="p-10 text-center text-gray-600">Loading products...</div>
//   if (error) return <div className="p-10 text-center text-red-600">{error}</div>
//   if (!products.length) return <div className="p-10 text-center text-gray-600">No products found.</div>

//   return (
//     <>
//       <main className="min-h-screen bg-pink-50 p-10 text-black">
//         <div className="max-w-7xl mx-auto">
//           <h1 className="text-5xl font-extrabold text-center text-pink-600 mb-4">
//             #GlamOnBoard's Collection
//           </h1>
//           <p className="text-center text-gray-600 mb-12 text-lg">Discover your perfect beauty essentials</p>

//           <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//             {products.map((product) => (
//               <div
//                 key={product.id}
//                 className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-pink-200 flex flex-col hover:-translate-y-2"
//               >
//                 {product.image && (
//                   <div className="relative h-80 w-full overflow-hidden bg-pink-100">
//                     <Image
//                       src={product.image}
//                       alt={product.name}
//                       fill
//                       className="object-cover group-hover:scale-110 transition-transform duration-500"
//                       sizes="(max-width: 1024px) 100vw, 25vw"
//                     />
//                     <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
//                   </div>
//                 )}

//                 <div className="p-6 flex flex-col justify-between flex-1">
//                   <div>
//                     <h2 className="text-xl font-bold text-gray-600 mb-2 transition-colors duration-300">
//                       {product.name}
//                     </h2>
//                     <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
//                       {product.description}
//                     </p>
//                   </div>

//                   <div className="mt-4 flex justify-between items-center pt-4 border-t border-gray-200">
//                     <span className="text-2xl font-bold text-pink-600">
//                       €{product.price ? product.price.toFixed(2) : '0.00'}
//                     </span>
//                     <button
//                       onClick={() => handleAddToCart(product)}
//                       className="text-xs font-semibold bg-pink-500 hover:bg-pink-600 text-white px-3 py-1.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
//                     >
//                       Checkout
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </main>

//       {/* Checkout Modal */}
//       {isCheckoutOpen && (
//         <>
//           <div
//             className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
//             onClick={() => setIsCheckoutOpen(false)}
//           />

//           <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//             <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
//               {/* Header */}
//               <div className="bg-pink-600 text-white p-6 flex items-center justify-between">
//                 <div className="flex items-center gap-3">
//                   <ShoppingBag className="w-8 h-8" />
//                   <div>
//                     <h2 className="text-2xl font-bold">Checkout</h2>
//                     <p className="text-pink-100 text-sm">Review your order</p>
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => setIsCheckoutOpen(false)}
//                   className="text-white hover:text-pink-200 transition-colors"
//                 >
//                   <X className="w-6 h-6" />
//                 </button>
//               </div>

//               {/* Cart Items */}
//               <div className="flex-1 overflow-y-auto p-6 space-y-4">
//                 {cart.length === 0 ? (
//                   <div className="text-center py-12">
//                     <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
//                     <p className="text-gray-600">Your cart is empty</p>
//                   </div>
//                 ) : (
//                   <>
//                     {cart.map((item) => (
//                       <div
//                         key={item.product.id}
//                         className="flex gap-4 bg-pink-50 p-4 rounded-xl border border-pink-200"
//                       >
//                         {item.product.image && (
//                           <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0">
//                             <Image
//                               src={item.product.image}
//                               alt={item.product.name}
//                               fill
//                               className="object-cover"
//                               sizes="96px"
//                             />
//                           </div>
//                         )}

//                         <div className="flex-1">
//                           <h3 className="font-bold text-gray-800 mb-1">
//                             {item.product.name}
//                           </h3>
//                           <p className="text-sm text-gray-600 mb-3">
//                             €{(item.product.price || 0).toFixed(2)} each
//                           </p>

//                           <div className="flex items-center gap-3">
//                             <button
//                               onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
//                               className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border-2 border-pink-500 text-pink-600 hover:bg-pink-100 transition-colors"
//                             >
//                               <Minus className="w-4 h-4" />
//                             </button>
//                             <span className="w-12 text-center font-bold text-gray-800 text-lg">
//                               {item.quantity}
//                             </span>
//                             <button
//                               onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
//                               className="w-8 h-8 flex items-center justify-center rounded-lg bg-pink-500 border-2 border-pink-500 text-white hover:bg-pink-600 transition-colors"
//                             >
//                               <Plus className="w-4 h-4" />
//                             </button>
//                           </div>
//                         </div>

//                         <div className="text-right">
//                           <p className="text-xl font-bold text-pink-600">
//                             €{((item.product.price || 0) * item.quantity).toFixed(2)}
//                           </p>
//                         </div>
//                       </div>
//                     ))}

//                     {/* Payment Methods */}
//                     <div className="pt-4">
//                       <h3 className="font-bold text-gray-800 mb-3 text-lg">Payment Method</h3>
//                       <div className="grid grid-cols-2 gap-3">
//                         <button
//                           onClick={() => setSelectedPayment('card')}
//                           className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
//                             selectedPayment === 'card'
//                               ? 'border-pink-500 bg-pink-50'
//                               : 'border-gray-200 hover:border-pink-300'
//                           }`}
//                         >
//                           <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
//                             selectedPayment === 'card' ? 'bg-pink-500' : 'bg-gray-200'
//                           }`}>
//                             <CreditCard className={`w-5 h-5 ${
//                               selectedPayment === 'card' ? 'text-white' : 'text-gray-600'
//                             }`} />
//                           </div>
//                           <div className="text-left">
//                             <p className="font-semibold text-gray-800">Card</p>
//                             <p className="text-xs text-gray-600">Credit/Debit</p>
//                           </div>
//                         </button>

//                         <button
//                           onClick={() => setSelectedPayment('bank')}
//                           className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
//                             selectedPayment === 'bank'
//                               ? 'border-pink-500 bg-pink-50'
//                               : 'border-gray-200 hover:border-pink-300'
//                           }`}
//                         >
//                           <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
//                             selectedPayment === 'bank' ? 'bg-pink-500' : 'bg-gray-200'
//                           }`}>
//                             <Building2 className={`w-5 h-5 ${
//                               selectedPayment === 'bank' ? 'text-white' : 'text-gray-600'
//                             }`} />
//                           </div>
//                           <div className="text-left">
//                             <p className="font-semibold text-gray-800">Bank</p>
//                             <p className="text-xs text-gray-600">Transfer</p>
//                           </div>
//                         </button>
//                       </div>
//                     </div>
//                   </>
//                 )}
//               </div>

//               {/* Summary Footer */}
//               {cart.length > 0 && (
//                 <div className="border-t border-gray-200 p-6 bg-gray-50">
//                   <div className="space-y-3 mb-4">
//                     <div className="flex justify-between text-gray-600">
//                       <span>Subtotal</span>
//                       <span className="font-semibold">€{subtotal.toFixed(2)}</span>
//                     </div>
//                     <div className="flex justify-between text-gray-600">
//                       <div className="flex items-center gap-2">
//                         <Truck className="w-4 h-4" />
//                         <span>Delivery Fee</span>
//                       </div>
//                       <span className="font-semibold">€{DELIVERY_FEE.toFixed(2)}</span>
//                     </div>
//                     <div className="flex justify-between text-2xl font-bold text-pink-600 pt-3 border-t-2 border-pink-200">
//                       <span>Total</span>
//                       <span>€{total.toFixed(2)}</span>
//                     </div>
//                   </div>

//                   <button
//                     onClick={handleCheckout}
//                     className="w-full bg-pink-600 hover:bg-pink-500 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
//                   >
//                     Complete Purchase
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </>
//       )}
//     </>
//   )
// }


'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import Image from 'next/image'
import { X, Plus, Minus, CreditCard, ShoppingBag, Truck, Loader2 } from 'lucide-react'
import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

type Product = {
  id: string
  name: string
  description: string
  image?: string
  price?: number
}

type CartItem = {
  product: Product
  quantity: number
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [cart, setCart] = useState<CartItem[]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  const DELIVERY_FEE = 5.00

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Supabase fetch error:', error)
        setError(error.message)
      } else {
        setProducts(data || [])
      }
      setLoading(false)
    }

    fetchProducts()
  }, [])

  const handleAddToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id)
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prevCart, { product, quantity: 1 }]
    })
    setIsCheckoutOpen(true)
  }

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCart(cart.filter(item => item.product.id !== productId))
    } else {
      setCart(cart.map(item =>
        item.product.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ))
    }
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price || 0) * item.quantity, 0)
  const total = subtotal + DELIVERY_FEE

  const handleStripeCheckout = async () => {
    if (cart.length === 0) return
    
    setIsProcessing(true)
    
    try {
      // Call your API to create Stripe checkout session
      const response = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ items: cart }),
      })

      const { sessionId, url, error } = await response.json()

      if (error) {
        throw new Error(error)
      }

      // Redirect to Stripe Checkout
            if (url) {
              window.location.href = url
            } else {
              const stripe = await stripePromise
              if (!stripe) {
                throw new Error('Stripe failed to initialize')
              }
              // Some @stripe/stripe-js versions/types may not include redirectToCheckout on the Stripe type,
              // so cast to any to call the method safely.
              const { error: stripeError } = await (stripe as any).redirectToCheckout({ sessionId })
              
              if (stripeError) {
                throw stripeError
              }
            }
    } catch (err: any) {
      console.error('Checkout error:', err)
      alert('Payment processing failed. Please try again.')
      setIsProcessing(false)
    }
  }

  if (loading) return <div className="p-10 text-center text-gray-600">Loading products...</div>
  if (error) return <div className="p-10 text-center text-red-600">{error}</div>
  if (!products.length) return <div className="p-10 text-center text-gray-600">No products found.</div>

  return (
    <>
      <main className="min-h-screen bg-pink-50 p-10 text-black">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-extrabold text-center text-pink-600 mb-4">
            #GlamOnBoard's Collection
          </h1>
          <p className="text-center text-gray-600 mb-12 text-lg">Discover your perfect beauty essentials</p>

          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-pink-200 flex flex-col hover:-translate-y-2"
              >
                {product.image && (
                  <div className="relative h-80 w-full overflow-hidden bg-pink-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 1024px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                  </div>
                )}

                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h2 className="text-xl font-bold text-gray-600 mb-2 transition-colors duration-300">
                      {product.name}
                    </h2>
                    <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-4 flex justify-between items-center pt-4 border-t border-gray-200">
                    <span className="text-2xl font-bold text-pink-600">
                      ${product.price ? product.price.toFixed(2) : '0.00'}
                    </span>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="text-xs font-semibold bg-pink-500 hover:bg-pink-600 text-white px-3 py-1.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
                    >
                      Checkout
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
            onClick={() => !isProcessing && setIsCheckoutOpen(false)}
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
              {/* Header */}
              <div className="bg-pink-600 text-white p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-8 h-8" />
                  <div>
                    <h2 className="text-2xl font-bold">Checkout</h2>
                    <p className="text-pink-100 text-sm">Review your order</p>
                  </div>
                </div>
                <button
                  onClick={() => !isProcessing && setIsCheckoutOpen(false)}
                  className="text-white hover:text-pink-200 transition-colors disabled:opacity-50"
                  disabled={isProcessing}
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600">Your cart is empty</p>
                  </div>
                ) : (
                  <>
                    {cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex gap-4 bg-pink-50 p-4 rounded-xl border border-pink-200"
                      >
                        {item.product.image && (
                          <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0">
                            <Image
                              src={item.product.image}
                              alt={item.product.name}
                              fill
                              className="object-cover"
                              sizes="96px"
                            />
                          </div>
                        )}

                        <div className="flex-1">
                          <h3 className="font-bold text-gray-800 mb-1">
                            {item.product.name}
                          </h3>
                          <p className="text-sm text-gray-600 mb-3">
                            ${(item.product.price || 0).toFixed(2)} each
                          </p>

                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              disabled={isProcessing}
                              className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border-2 border-pink-500 text-pink-600 hover:bg-pink-100 transition-colors disabled:opacity-50"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-12 text-center font-bold text-gray-800 text-lg">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              disabled={isProcessing}
                              className="w-8 h-8 flex items-center justify-center rounded-lg bg-pink-500 border-2 border-pink-500 text-white hover:bg-pink-600 transition-colors disabled:opacity-50"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-xl font-bold text-pink-600">
                            ${((item.product.price || 0) * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}

                    {/* Payment Method Info */}
                    <div className="pt-4">
                      <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
                        <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
                          <CreditCard className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-800">Secure Payment with Stripe</p>
                          <p className="text-sm text-gray-600">You'll be redirected to complete your payment securely</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Summary Footer */}
              {cart.length > 0 && (
                <div className="border-t border-gray-200 p-6 bg-gray-50">
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-semibold">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <div className="flex items-center gap-2">
                        <Truck className="w-4 h-4" />
                        <span>Delivery Fee</span>
                      </div>
                      <span className="font-semibold">${DELIVERY_FEE.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-2xl font-bold text-pink-600 pt-3 border-t-2 border-pink-200">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleStripeCheckout}
                    disabled={isProcessing}
                    className="w-full bg-pink-600 hover:bg-pink-500 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-5 h-5" />
                        Pay with Stripe
                      </>
                    )}
                  </button>
                  
                  <p className="text-center text-xs text-gray-500 mt-3">
                    🔒 Secure payment powered by Stripe
                  </p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  )
}