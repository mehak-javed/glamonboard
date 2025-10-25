'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white/70 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
            <div className="max-w-8xl px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="">
                        <Link href="/" >
                            <Image src='/logo-1.png' width={190} height={190} alt='logo' />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link href="/" className="hover:bg-pink-500 text-pink-600 hover:text-white px-5 py-2 rounded-md text-md font-medium transition-colors duration-200">
                                Home
                            </Link>
                            
                            <Link href="/products" className="hover:bg-pink-500 text-pink-600 hover:text-white px-5 py-2 rounded-md text-md font-medium transition-colors duration-200">
                                Products
                            </Link>
                            <Link href="/about" className="hover:bg-pink-500 text-pink-600 hover:text-white px-5 py-2 rounded-md text-md font-medium transition-colors duration-200">
                                About
                            </Link>
                            <Link href="/contact" className="hover:bg-pink-500 text-pink-600 hover:text-white px-5 py-2 rounded-md text-md font-medium transition-colors duration-200">
                                Contact
                            </Link>
                        </div>
                    </div>

                    {/* CTA Button */}
                   <div className="hidden md:block">
                                <Link href="/products" className="text-white bg-pink-600 px-6 py-2 rounded-full text-sm font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl">
                                    Order Now
                                </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-purple-600 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-purple-500"
                        >
                            <svg
                                className="h-6 w-6"
                                stroke="currentColor"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                {isOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="md:hidden">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/95 backdrop-blur-md rounded-lg mt-2 shadow-lg border">
                            <Link
                                href="/"
                                className="text-pink-600 hover:text-pink-500 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
                                onClick={() => setIsOpen(false)}
                            >
                                Home
                            </Link>
                            
                            <Link
                                href="/products"
                                className="text-pink-600 hover:text-pink-500 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
                                onClick={() => setIsOpen(false)}
                            >
                                Products
                            </Link>
                            <Link
                                href="/about"
                                className="text-pink-600 hover:text-pink-500 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
                                onClick={() => setIsOpen(false)}
                            >
                                About
                            </Link>
                            <Link
                                href="/contact"
                                className="text-pink-600 hover:text-pink-500 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
                                onClick={() => setIsOpen(false)}
                            >
                                Contact
                            </Link>
                            <div className="hidden md:block">
                                <Link href="/products" className="text-white bg-pink-600 px-6 py-2 rounded-full text-sm font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl">
                                    Order Now
                                </Link>
                             </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}