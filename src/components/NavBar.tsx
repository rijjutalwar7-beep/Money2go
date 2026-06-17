import { ChevronDown, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function NavBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-surface-container-lowest border-b border-outline-variant fixed top-0 w-full z-50">
      <div className="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-4">
        <a className="flex items-center" href="#">
          <img 
            alt="Money2Go Logo" 
            className="h-10 w-auto mr-2" 
            src="https://lh3.googleusercontent.com/aida/AP1WRLucokDgYxQ_Vff8CznYIefsYokYlbTjHD3uw9QGBwq6gnZ1i-Seu-YwQ-jQxAa6r_Ryt0Vpy0pHp32qkhJWV9oJB6TmgLGkfP9I8lofcp9f87sFF6VUBubhIuU_cpCHfkrbDwJ_r_ipL9He0jfxAVK2dhi8R3qHMH5jD-TuN_gmuDNQOKWDHMvgPLU2Ib_My2wbf8uIyN6_GVmWgPc0eRtS3lw3eob9hJjS0aHkuAgjl1AImedUxL9z6QM" 
          />
        </a>
        
        <div className="hidden lg:flex flex-1 justify-end items-center mr-6 space-x-4">
          <a className="text-sm font-semibold whitespace-nowrap text-primary border-b-2 border-bank-red pb-1 scale-[0.98] transition-transform duration-200" href="#">Home</a>
          <a className="text-sm font-semibold whitespace-nowrap text-on-surface-variant hover:text-bank-red transition-colors hover:bg-surface-container-low px-2 py-1 rounded" href="#">About Us</a>
          <div className="relative group cursor-pointer">
            <a className="text-sm font-semibold whitespace-nowrap text-on-surface-variant hover:text-bank-red transition-colors flex items-center hover:bg-surface-container-low px-2 py-1 rounded" href="#">
              Funding Solutions <ChevronDown className="ml-1 w-[16px] h-[16px]" />
            </a>
            <div className="absolute left-0 mt-2 w-64 bg-surface-container-lowest border border-outline-variant rounded shadow-md hidden group-hover:block z-50">
              <a className="block px-4 py-2 text-sm text-primary hover:bg-surface-container-low hover:text-bank-red" href="#">Project Funding</a>
              <a className="block px-4 py-2 text-sm text-primary hover:bg-surface-container-low hover:text-bank-red" href="#">Business Loans</a>
              <a className="block px-4 py-2 text-sm text-primary hover:bg-surface-container-low hover:text-bank-red" href="#">Working Capital Finance</a>
            </div>
          </div>
          <a className="text-sm font-semibold whitespace-nowrap text-on-surface-variant hover:text-bank-red transition-colors hover:bg-surface-container-low px-2 py-1 rounded" href="#">Channel Partners</a>
          <a className="text-sm font-semibold whitespace-nowrap text-on-surface-variant hover:text-bank-red transition-colors hover:bg-surface-container-low px-2 py-1 rounded" href="#">Financial Insights</a>
          <a className="text-sm font-semibold whitespace-nowrap text-on-surface-variant hover:text-bank-red transition-colors hover:bg-surface-container-low px-2 py-1 rounded" href="#">Careers</a>
        </div>
        
        <div className="hidden lg:flex space-x-4 items-center shrink-0">
          <button className="px-4 py-2 border border-bank-navy text-bank-navy text-sm font-semibold whitespace-nowrap rounded hover:bg-surface-container-low transition-colors">Contact Us</button>
          <button className="px-4 py-2 bg-bank-red text-white text-sm font-semibold whitespace-nowrap rounded hover:bg-[#c81017] transition-colors shadow-sm">Get Started</button>
        </div>
        
        <div className="lg:hidden flex items-center">
          <button 
            className="text-bank-navy p-2 hover:bg-surface-container-low rounded-md transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-[28px] h-[28px]" />
            ) : (
              <Menu className="w-[28px] h-[28px]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-t border-outline-variant max-h-[calc(100vh-80px)] overflow-y-auto">
          <div className="px-margin-mobile py-4 space-y-4 flex flex-col">
            <a className="text-base font-semibold text-primary block py-2" href="#">Home</a>
            <a className="text-base font-semibold text-on-surface-variant hover:text-bank-red transition-colors block py-2" href="#">About Us</a>
            <div className="space-y-2">
              <span className="text-base font-semibold text-on-surface-variant block py-2">Funding Solutions</span>
              <div className="pl-4 space-y-2 border-l-2 border-outline-variant/30 ml-2">
                <a className="block text-sm font-medium text-on-surface-variant hover:text-bank-red py-2" href="#">Project Funding</a>
                <a className="block text-sm font-medium text-on-surface-variant hover:text-bank-red py-2" href="#">Business Loans</a>
                <a className="block text-sm font-medium text-on-surface-variant hover:text-bank-red py-2" href="#">Working Capital Finance</a>
              </div>
            </div>
            <a className="text-base font-semibold text-on-surface-variant hover:text-bank-red transition-colors block py-2" href="#">Channel Partners</a>
            <a className="text-base font-semibold text-on-surface-variant hover:text-bank-red transition-colors block py-2" href="#">Financial Insights</a>
            <a className="text-base font-semibold text-on-surface-variant hover:text-bank-red transition-colors block py-2" href="#">Careers</a>
            
            <div className="pt-4 border-t border-outline-variant/30 flex flex-col space-y-3">
              <button className="w-full px-4 py-3 border border-bank-navy text-bank-navy text-base font-semibold rounded hover:bg-surface-container-low transition-colors">Contact Us</button>
              <button className="w-full px-4 py-3 bg-bank-red text-white text-base font-semibold rounded hover:bg-[#c81017] transition-colors shadow-sm">Get Started</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
