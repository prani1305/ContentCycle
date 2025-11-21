// app/page.tsx
'use client';

import { UploadZone } from '@/components/UploadZone';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="max-w-4xl mx-auto pt-20 px-6">
        {/* Logo and Heading */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-16 h-16 relative">
            <Image
              src="/logo.png"
              alt="ContentCycle Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <h1 className="text-5xl font-bold text-gray-800">
            ContentCycle.AI
          </h1>
        </div>
        
        <p className="text-xl text-gray-600 text-center mb-12">
          Turn any pieces of information into weeks of high-performing content
        </p>
        <UploadZone />
        
        {/* Features Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-emerald-100">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Theme Extraction</h3>
            <p className="text-gray-600 text-sm">AI identifies multiple high-value themes from your content</p>
          </div>
          
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-emerald-100">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🚀</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Platform Optimization</h3>
            <p className="text-gray-600 text-sm">Tailored content for LinkedIn, Twitter, blogs, and more</p>
          </div>
          
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-emerald-100">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Performance Ranking</h3>
            <p className="text-gray-600 text-sm">AI predicts which content will perform best</p>
          </div>
        </div>
      </div>
    </div>
  );
}