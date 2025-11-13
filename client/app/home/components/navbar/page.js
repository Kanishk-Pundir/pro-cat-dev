'use client';
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation"; // For redirection (Next.js 13+ app router)
import { User, ShoppingCart } from "lucide-react";
import { auth } from "../../../../utils/api"; // Updated to relative path

export default function Navbar() {
  // State to control the user menu popup
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const router = useRouter(); // Hook for navigation

  // Placeholder user data (replace with real data from API/context)
  // Example: Fetch from an API or useContext for user state
  const user = {
    username: "Trial1", // Replace with actual username
    name: "Trial1",     // Replace with actual name
    email: "trial1@gmail.com.com", // Replace with actual email
  };

  // Handle logout using your API's auth.logout()
  const handleLogout = async () => {
    try {
      auth.logout(); // Clear the token from localStorage (as per your API)
      setIsUserMenuOpen(false); // Close the menu
      router.push('/'); // Redirect to home/login page (matches your API's 401 redirect)
    } catch (error) {
      console.error('Logout failed:', error); // Basic error handling
      // Optionally, show a toast or alert to the user
    }
  };

  return (
    <header className="bg-white border-b border-gray-700">
      <div className="max-w-8xl mx-auto p-4 flex items-center justify-between">
        {/* Placeholder for API calls */}
        <Link href="/" className="flex items-center gap-3">
          <img src="logo.jpg" alt="Logo" /> {/* Logo image -- set img size and stuff accordingly */}
          <span className="font-semibold text-lg text-purple-600">Pro-Cat Shoppers Guide</span>
        </Link>
        <div className="relative flex items-center gap-6"> {/* Added 'relative' for popup positioning */}
          <button className="p-2 rounded-full hover:bg-purple-100 transition">
            <ShoppingCart className="w-5 h-5 text-purple-600" />
          </button>
          <button
            className="p-2 rounded-full hover:bg-purple-100 transition"
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)} // Toggle popup on click
          >
            <User className="w-5 h-5 text-purple-600" />
          </button>
          {/* User menu popup */}
          {isUserMenuOpen && (
            <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-10">
              <p className="text-sm text-gray-700 mb-2">
                <strong>Username:</strong> {user.username}
              </p>
              <p className="text-sm text-gray-700 mb-2">
                <strong>Name:</strong> {user.name}
              </p>
              <p className="text-sm text-gray-700 mb-4">
                <strong>Email:</strong> {user.email}
              </p>
              <button
                onClick={handleLogout}
                className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}