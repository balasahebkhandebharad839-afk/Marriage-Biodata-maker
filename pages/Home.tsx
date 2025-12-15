import React from 'react';
import { Link } from 'react-router-dom';
import { FileHeart, Printer, ShieldCheck } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="bg-orange-50">
      {/* Hero Section */}
      <div className="relative bg-maroon-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/1920/1080?blur=5" 
            alt="Wedding Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-maroon-900 to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 flex flex-col justify-center min-h-[500px]">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 font-serif text-gold-400">
            Create Your Perfect <br/> Marriage Biodata Online
          </h1>
          <p className="mt-4 text-xl text-gray-200 max-w-2xl">
            Design a professional and traditional Indian marriage biodata in minutes. 
            Free, secure, and instant PDF download.
          </p>
          <div className="mt-8 flex gap-4">
            <Link
              to="/create"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-maroon-900 bg-gold-400 hover:bg-gold-500 md:text-lg shadow-lg hover:shadow-xl transition-all"
            >
              Create Biodata
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center px-8 py-3 border border-white text-base font-medium rounded-md text-white hover:bg-white/10 md:text-lg transition-all"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 font-serif">Why Choose Vivaha?</h2>
          <p className="mt-4 text-lg text-gray-600">We make it easy to create a stunning first impression.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow border-t-4 border-maroon-600">
            <div className="bg-maroon-100 w-12 h-12 rounded-full flex items-center justify-center mb-6 mx-auto">
              <FileHeart className="w-6 h-6 text-maroon-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">Traditional Formats</h3>
            <p className="text-gray-600 text-center">
              Designed keeping Indian traditions in mind. Perfect for arranged marriages.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow border-t-4 border-maroon-600">
            <div className="bg-maroon-100 w-12 h-12 rounded-full flex items-center justify-center mb-6 mx-auto">
              <ShieldCheck className="w-6 h-6 text-maroon-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">100% Privacy</h3>
            <p className="text-gray-600 text-center">
              Your data stays in your browser. We do not store or share your personal information.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow border-t-4 border-maroon-600">
            <div className="bg-maroon-100 w-12 h-12 rounded-full flex items-center justify-center mb-6 mx-auto">
              <Printer className="w-6 h-6 text-maroon-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">Instant Print/PDF</h3>
            <p className="text-gray-600 text-center">
              Generate your biodata instantly. Save as PDF or print directly from the browser.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
