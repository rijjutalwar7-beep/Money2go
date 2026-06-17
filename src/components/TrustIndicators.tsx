export function TrustIndicators() {
  return (
    <section className="py-12 bg-surface-container-lowest border-b border-outline-variant">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
        <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest mb-8">Trusted Financial Institutions</p>
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2 font-bold text-lg md:text-xl text-on-surface-variant">
            <div className="w-6 h-6 md:w-8 md:h-8 bg-on-surface-variant rounded"></div> TATA Capital
          </div>
          <div className="flex items-center gap-2 font-bold text-lg md:text-xl text-on-surface-variant">
            <div className="w-6 h-6 md:w-8 md:h-8 bg-on-surface-variant rounded-full"></div> ICICI Bank
          </div>
          <div className="flex items-center gap-2 font-bold text-lg md:text-xl text-on-surface-variant">
            <div className="w-6 h-6 md:w-8 md:h-8 bg-on-surface-variant transform rotate-45"></div> HDFC
          </div>
          <div className="flex items-center gap-2 font-bold text-lg md:text-xl text-on-surface-variant">
            <div className="w-6 h-6 md:w-8 md:h-8 border-2 border-on-surface-variant rounded"></div> Axis Bank
          </div>
          <div className="flex items-center gap-2 font-bold text-lg md:text-xl text-on-surface-variant">
            <div className="w-6 h-6 md:w-8 md:h-8 bg-on-surface-variant rounded-t-lg"></div> SBI
          </div>
        </div>
      </div>
    </section>
  );
}
