"use client"

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, MessageSquare, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      detail: "info@glamonboard.com",
      link: "mailto:info@glamonboard.com",
      color: "pink"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      detail: "+1 (555) 123-4567",
      link: "tel:+15551234567",
      color: "purple"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Visit Us",
      detail: "123 Beauty Street, NYC",
      link: "#",
      color: "pink"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Working Hours",
      detail: "Mon - Fri: 9AM - 6PM",
      link: "#",
      color: "purple"
    }
  ];

  

  return (
    <div className="min-h-screen bg-white">
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-pink-50">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-100 rounded-full filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full filter blur-3xl opacity-30"></div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6 px-6 py-2 bg-pink-500 text-white text-sm font-semibold rounded-full shadow-lg">
            Get In Touch
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-600 mb-6">
            Let's Connect
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions about our products or services? We'd love to hear from you.
          </p>
        </div>
      </section>

       {/* Contact Info Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, index) => (
              <a
                key={index}
                href={item.link}
                className="group bg-white rounded-2xl p-8 shadow-lg transition-all duration-300  border border-gray-100"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                  item.color === 'pink' ? 'bg-pink-100 text-pink-500' : 'bg-purple-100 text-purple-400'
                } `}>
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.detail}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
      {/* Map Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl overflow-hidden shadow-xl">
            <div className="aspect-video bg-gray-200 relative">
              <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1841741899337!2d-73.98823492346498!3d40.75889097138558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                >

                </iframe>
            </div>
          </div>
        </div>
      </section>

     
    </div>
  );
}