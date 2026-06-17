import { Share2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-bank-navy w-full text-body-md font-body-md">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop py-16 w-full max-w-container-max mx-auto">
        <div className="col-span-1 sm:col-span-2 md:col-span-1 mb-8 md:mb-0">
          <div className="text-headline-md font-headline-md font-bold text-white mb-4">Money2Go</div>
          <p className="font-body-md text-body-md text-white/80 mb-4">Funding Ambition. Powering Growth.</p>
          <div className="font-body-md text-body-md text-white/80">
            D-8, 2nd Floor, Kiran Garden,<br/>
            Uttam Nagar (West),<br/>
            New Delhi – 110059
          </div>
        </div>
        <div className="col-span-1 mt-6 sm:mt-0">
          <h4 className="font-label-lg text-label-lg mb-4 text-bank-red">Quick Links</h4>
          <ul className="space-y-2 font-label-lg text-label-lg">
            <li><a className="text-white/80 hover:text-bank-red transition-colors" href="#">Home</a></li>
            <li><a className="text-white/80 hover:text-bank-red transition-colors" href="#">About Us</a></li>
            <li><a className="text-white/80 hover:text-bank-red transition-colors" href="#">Careers</a></li>
            <li><a className="text-white/80 hover:text-bank-red transition-colors" href="#">Contact Us</a></li>
          </ul>
        </div>
        <div className="col-span-1 mt-6 sm:mt-0">
          <h4 className="font-label-lg text-label-lg mb-4 text-bank-red">Services</h4>
          <ul className="space-y-2 font-label-lg text-label-lg">
            <li><a className="text-white/80 hover:text-bank-red transition-colors" href="#">Funding Solutions</a></li>
            <li><a className="text-white/80 hover:text-bank-red transition-colors" href="#">Channel Partners</a></li>
            <li><a className="text-white/80 hover:text-bank-red transition-colors" href="#">Financial Insights</a></li>
          </ul>
        </div>
        <div className="col-span-1 mt-6 sm:mt-0">
          <h4 className="font-label-lg text-label-lg mb-4 text-bank-red">Legal</h4>
          <ul className="space-y-2 font-label-lg text-label-lg">
            <li><a className="text-white/80 hover:text-bank-red transition-colors" href="#">Privacy Policy</a></li>
            <li><a className="text-white/80 hover:text-bank-red transition-colors" href="#">Terms of Service</a></li>
            <li><a className="text-white/80 hover:text-bank-red transition-colors" href="#">Cookie Policy</a></li>
            <li><a className="text-white/80 hover:text-bank-red transition-colors" href="#">Regulatory Disclosures</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-4 pt-8 border-t border-white/20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center font-body-md text-body-md text-white/80 pb-8 text-center md:text-left">
        <p className="mb-4 md:mb-0">© 2024 Money2Go Financial Services. All rights reserved.</p>
        <div className="flex gap-4">
          <a className="hover:text-bank-red transition-colors" href="#"><Share2 className="w-5 h-5" /></a>
        </div>
      </div>
    </footer>
  );
}
