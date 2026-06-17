import { Phone, Mail } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-16 bg-bank-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px' }}></div>
      <div className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop text-center relative z-10">
        <h2 className="font-headline-lg text-headline-lg md:font-headline-lg md:text-headline-lg mb-6 text-white">Secure Your Funding Today</h2>
        <p className="font-body-lg text-body-lg mb-10 text-primary-fixed opacity-90">Our advisory team is ready to analyze your requirements and connect you with the optimal lending partners.</p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-8">
          <button className="w-full sm:w-auto px-8 py-4 bg-bank-red text-white font-label-lg text-label-lg rounded hover:bg-[#c81017] transition-colors shadow-lg">
            Apply Now
          </button>
          <button className="w-full sm:w-auto px-8 py-4 border border-white text-white font-label-lg text-label-lg rounded hover:bg-white hover:text-bank-navy transition-colors">
            Request a Callback
          </button>
        </div>
        <div className="flex flex-wrap justify-center gap-6 font-label-md text-label-md text-primary-fixed">
          <div className="flex items-center gap-2"><Phone className="w-[18px] h-[18px] text-bank-red" /> +91 8882 938 042</div>
          <div className="flex items-center gap-2"><Mail className="w-[18px] h-[18px] text-bank-red" /> hello@money2go.in</div>
        </div>
      </div>
    </section>
  );
}
