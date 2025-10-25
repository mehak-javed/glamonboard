'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, Sparkles, Package, CreditCard, Truck, RefreshCw, Mail } from 'lucide-react'
import Link from 'next/link'

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const faqs = [
    {
      icon: <Package className="w-6 h-6" />,
      question: "What products does GlamOnboard offer?",
      answer: "GlamOnboard specializes in premium beauty and cosmetic products including makeup, skincare, haircare, fragrances, and beauty tools. We curate only the finest products from trusted brands to ensure quality and authenticity."
    },
    {
      icon: <Truck className="w-6 h-6" />,
      question: "How long does shipping take?",
      answer: "Standard shipping typically takes 3-7 business days. Express shipping (1-3 business days) is available at checkout. International orders may take 7-14 business days depending on your location. You'll receive a tracking number once your order ships."
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, Mastercard, American Express), debit cards, and secure payment through Stripe. All transactions are encrypted and secure to protect your payment information."
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for unopened and unused products in their original packaging. If you're not satisfied with your purchase, contact our customer service team to initiate a return. Refunds are processed within 5-7 business days after we receive the returned item."
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      question: "Are your products authentic?",
      answer: "Absolutely! We guarantee 100% authentic products. We source directly from authorized distributors and brands. Every product comes with authenticity verification, and we never sell counterfeit or expired items."
    },
    {
      icon: <Package className="w-6 h-6" />,
      question: "Do you offer free shipping?",
      answer: "Yes! We offer free standard shipping on orders over $50 within the continental US. For orders under $50, a flat shipping fee of $5.99 applies. Express shipping options are available for an additional fee."
    },
    {
      icon: <Mail className="w-6 h-6" />,
      question: "How can I track my order?",
      answer: "Once your order ships, you'll receive an email with a tracking number and link. You can also track your order by logging into your account and viewing your order history. If you have any issues, our customer service team is here to help."
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      question: "Do you have a loyalty program?",
      answer: "Yes! Join our GlamRewards program and earn points with every purchase. Points can be redeemed for discounts on future orders. You'll also get exclusive access to sales, new product launches, and birthday treats!"
    },
    {
      icon: <Package className="w-6 h-6" />,
      question: "Can I change or cancel my order?",
      answer: "Orders can be modified or cancelled within 2 hours of placement. After that, your order enters our fulfillment process and cannot be changed. Please contact us immediately at support@glamonboard.com if you need to make changes."
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      question: "Is it safe to shop on GlamOnboard?",
      answer: "Yes! Your security is our priority. We use SSL encryption for all transactions, and we never store your complete credit card information. Our payment processing is handled by Stripe, a trusted and secure payment platform."
    },
    {
      icon: <Truck className="w-6 h-6" />,
      question: "Do you ship internationally?",
      answer: "Yes, we ship to most countries worldwide! International shipping rates and delivery times vary by location. Customs duties and taxes may apply and are the responsibility of the customer. Check our shipping page for more details."
    },
    {
      icon: <Mail className="w-6 h-6" />,
      question: "How can I contact customer service?",
      answer: "Our customer service team is available Monday-Friday, 9 AM - 6 PM EST. You can reach us via email at support@glamonboard.com, through our contact form, or by calling 1-800-GLAM-BOARD. We typically respond within 24 hours."
    }
  ]

  return (
    <div className="min-h-screen bg-linear-to-br from-pink-50 via-white to-purple-50">


      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left transition-colors duration-200 hover:bg-pink-50"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="text-pink-600 shrink-0">
                    {faq.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {faq.question}
                  </h3>
                </div>
                <div className="text-pink-600 shrink-0 ml-4">
                  {openIndex === index ? (
                    <ChevronUp className="w-6 h-6" />
                  ) : (
                    <ChevronDown className="w-6 h-6" />
                  )}
                </div>
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-6 pt-2">
                  <div className="pl-10 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}