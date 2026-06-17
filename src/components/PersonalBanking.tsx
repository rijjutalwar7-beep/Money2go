import { Building, HardHat } from 'lucide-react';

export function PersonalBanking() {
  return (
    <section className="py-16 bg-surface border-b border-outline-variant">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-bank-navy mb-6">Building Your Future</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6">Realize your dream of homeownership with our competitive home loan solutions. We offer flexible tenures, attractive interest rates, and a seamless approval process designed around your life.</p>
          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-4 p-4 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm">
              <Building className="text-bank-red w-8 h-8 flex-shrink-0" />
              <div>
                <h4 className="font-headline-md text-headline-md text-bank-navy text-lg">Home Purchase Loans</h4>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">Financing for new or resale properties.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm">
              <HardHat className="text-bank-red w-8 h-8 flex-shrink-0" />
              <div>
                <h4 className="font-headline-md text-headline-md text-bank-navy text-lg">Home Construction Loans</h4>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">Build your custom home from the ground up.</p>
              </div>
            </div>
          </div>
          <button className="px-6 py-3 bg-bank-red text-white font-label-lg text-label-lg rounded hover:bg-[#c81017] transition-colors shadow-sm">Apply for Home Loan</button>
        </div>
        <div className="rounded-xl overflow-hidden shadow-md border border-outline-variant">
          <img alt="Home Loans" className="w-full h-auto object-cover aspect-[4/3]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFS99OwOW2RSJBz90K5BitUiNTUY3wa88qHXwRv8bzlNx4FoUzhSQH07PJ5J4yNczPgjiY6OkOLJUlZmfbAnHDeN4EV13ZX9kJimYNW2BFJKaUprGJTQb1uJic9mIEgXq0YyMBs-hYuiGbbqOR3mGaAMNgAYOMmdb0TC15qqy8x2Eh2X2-Bk7EpY9wQYrVx3HChO_X67c3_AQ2uyx1BaWFrkduieBq_Dy6FBxY2KmSVMo6pTH1T7-ExmBCMmf8fNSJGJZLjDqMuOs" />
        </div>
      </div>
    </section>
  );
}
