import { ArrowRight, ShieldCheck, Handshake } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative bg-surface-container-low border-b border-outline-variant overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
        <div className="z-10 order-2 md:order-1">
          <div className="inline-block px-3 py-1 mb-6 bg-surface-container-lowest border border-outline-variant rounded-full text-bank-navy font-label-md text-label-md uppercase tracking-wider shadow-sm">
            Financial Solutions Company
          </div>
          <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-bank-navy mb-6">
            Funding Ambition.<br/>Powering Growth.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-lg">
            Helping businesses and individuals secure the right funding solutions through expert guidance, trusted lender relationships, and transparent advisory services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 bg-bank-red text-white font-label-lg text-label-lg rounded hover:bg-[#c81017] transition-colors text-center shadow-sm">
              Explore Funding Solutions
            </button>
            <button className="px-6 py-3 border border-bank-navy text-bank-navy font-label-lg text-label-lg rounded hover:bg-surface-container-lowest transition-colors text-center flex items-center justify-center bg-transparent">
              Talk to an Advisor <ArrowRight className="ml-2 w-[20px] h-[20px]" />
            </button>
          </div>
          <div className="mt-10 flex items-center gap-6 text-on-surface-variant font-label-md text-label-md">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-bank-red w-[20px] h-[20px]" /> Expert Guidance
            </div>
            <div className="flex items-center gap-2">
              <Handshake className="text-bank-red w-[20px] h-[20px]" /> Trusted Lenders
            </div>
          </div>
        </div>
        <div className="z-10 order-1 md:order-2 mb-8 md:mb-0 relative">
          <div className="aspect-[1.79] rounded-xl overflow-hidden shadow-lg border border-outline-variant">
            <img alt="Professional Indian business owner in modern corporate office" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLuSv6z87S8RjbAhIesb3lXzt-r7z5K6HJcARPbT1qkm-N7_lqV9MblyLLXtyBODMexbqHWZwchisI5PdSPqJi3BoG0WJo5MsjplU_USM5iSD9-f8Z-tkVCfxGexz4tF17drvNp3y12-iQxI0DggU3EmSI90Doi3mQSUgjDazE2UpFqiRLCtVlcHJrBfhfqHHVNFBqd5leBCtS4CRDKfOuRUetu7fgjFJF1Ting4JrC-2UnnqJ2WKN4IfgA" />
          </div>
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-surface-container-lowest rounded-lg -z-10 border border-outline-variant shadow-sm"></div>
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary-fixed rounded-full -z-10 opacity-50"></div>
        </div>
      </div>
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#004c8f 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
    </section>
  );
}
