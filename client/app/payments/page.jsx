"use client";  // This must be the very first line.

import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';  // Using Next.js routing.



export default function PaymentPage() {
  // All hooks must be inside the function body, like this:
  const [totalPrice] = useState(1299.99);
  const router = useRouter();  // Hook call is now inside the component.

  const handleBackToHome = () => {
    router.push('/home');  // Updated navigation.
    console.log('Navigate back to home');
  };

  return (
    <div className="min-h-screen bg-violet-950 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
          Payments Page
        </h1>
        
        <div className="flex justify-center mb-6">
          <div className="bg-white p-4 rounded-xl shadow-md">
            <img
                src="/qrcode.png"
                alt="Payment QR Code"
                className="w-48 h-48"
            />
          </div>
        </div>

        <div className="text-center mb-8">
          <p className="text-gray-600 text-sm mb-2">Total Amount</p>
          <p className="text-4xl font-bold text-indigo-600">
            ₹{totalPrice.toFixed(2)}
          </p>
        </div>

        <button
          onClick={handleBackToHome}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>
      </div>
    </div>
  );
}