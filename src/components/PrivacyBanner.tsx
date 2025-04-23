import React from 'react';
import { ShieldCheck, Lock, Eye } from 'lucide-react';

export function PrivacyBanner() {
  return (
    <div className="relative overflow-hidden">
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 z-0" 
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1557682250-81fdad019a87?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80)', 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.15
        }}
      />
      
      <div className="relative z-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Your Privacy & Security</h2>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
              We prioritize your privacy and data security at every step of your therapeutic journey
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto">
            <div className="grid gap-8 md:grid-cols-3">
              <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
                <div className="rounded-full bg-blue-100 w-12 h-12 flex items-center justify-center mb-4">
                  <ShieldCheck className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">HIPAA Compliant</h3>
                <p className="text-gray-600">
                  Our platform adheres to all privacy regulations to ensure your medical information remains protected.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
                <div className="rounded-full bg-blue-100 w-12 h-12 flex items-center justify-center mb-4">
                  <Lock className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">End-to-End Encryption</h3>
                <p className="text-gray-600">
                  All communications between you and your therapist are encrypted to ensure complete confidentiality.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
                <div className="rounded-full bg-blue-100 w-12 h-12 flex items-center justify-center mb-4">
                  <Eye className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">User Control</h3>
                <p className="text-gray-600">
                  You maintain complete control over what information is shared and with whom at all times.
                </p>
              </div>
            </div>
            
            <div className="mt-12 text-center">
              <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                View Privacy Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}