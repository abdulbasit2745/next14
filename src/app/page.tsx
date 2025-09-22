// app/page.tsx
"use client";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Our Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg shadow-md">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-3xl mb-4">
              💡
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Innovative Ideas
            </h3>
            <p className="text-center text-gray-600">
              We bring fresh perspectives to every project.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg shadow-md">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white text-3xl mb-4">
              🚀
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Rapid Deployment
            </h3>
            <p className="text-center text-gray-600">
              Get your solutions up and running quickly.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg shadow-md">
            <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center text-white text-3xl mb-4">
              🔒
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Secure & Reliable
            </h3>
            <p className="text-center text-gray-600">
              Built with security and stability in mind.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
