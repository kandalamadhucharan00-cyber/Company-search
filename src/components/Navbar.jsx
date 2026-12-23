import { Building2 } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side - Brand */}
          <div className="flex items-center space-x-3">
            <Building2 className="w-8 h-8 text-primary-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">FileSure</h1>
              <p className="text-xs text-gray-500 -mt-1">Company Intelligence</p>
            </div>
          </div>

          {/* Right side - Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="#companies" 
              className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
            >
              Companies
            </a>
            <a 
              href="#about" 
              className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
            >
              About
            </a>
            <a 
              href="#help" 
              className="text-sm font-medium text-gray-500 hover:text-primary-600 transition-colors"
            >
              Help
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-gray-500 hover:text-gray-700">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
