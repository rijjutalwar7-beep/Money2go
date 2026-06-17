export function IndustriesWeServe() {
  return (
    <section className="py-16 bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 rounded-xl overflow-hidden shadow-md border border-outline-variant">
          <img alt="Project Funding" className="w-full h-auto object-cover aspect-[4/3]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBts-RG_B-K8VjIkyLyFtGBxtv8yVzJQ8lGqar4NXZK2Axcd4RPOchbwKci-HYCkcZZWxBlVGFWeAqxHgQxfdVVh9c-QFNPJzUdHJFEoNjAJkkkBekXny0uGDArgprf_acDyhWhADJp8pRGnU47qDwpFPCzGPF4ich0KjN50wFNxn_a4POn3sx_u1qjgf3wxb0tjK-jd_qsNbk0qUFABF5UC0Yh5zKEEg_xkyJGyvnPeX0pJOYGJEED9ZNKNJYy6M3xNOoHfHpmrM4" />
        </div>
        <div className="order-1 md:order-2">
          <h2 className="font-headline-lg text-headline-lg text-bank-navy mb-6">Powering Industrial Growth</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6">We provide robust project funding solutions designed for scale. From manufacturing and infrastructure to real estate development, our structured finance options ensure your ambitions are fully capitalized.</p>
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="p-4 bg-surface-container-lowest border border-outline-variant rounded-lg">
              <span className="block text-headline-md font-headline-md text-bank-red mb-1">₹500Cr+</span>
              <span className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Deals Facilitated</span>
            </div>
            <div className="p-4 bg-surface-container-lowest border border-outline-variant rounded-lg">
              <span className="block text-headline-md font-headline-md text-bank-red mb-1">50+</span>
              <span className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Industrial Partners</span>
            </div>
          </div>
          <button className="px-6 py-3 bg-bank-red text-white font-label-lg text-label-lg rounded hover:bg-[#c81017] transition-colors shadow-sm">Explore Industrial Finance</button>
        </div>
      </div>
    </section>
  );
}
