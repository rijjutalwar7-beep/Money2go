import { CheckCircle2, ArrowRight } from 'lucide-react';

export function AboutUs() {
  return (
    <section className="py-16 bg-surface">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-bank-navy mb-6">Expertise You Can Trust</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6">
            Our team of seasoned financial professionals brings decades of experience from top-tier institutions. We pride ourselves on delivering bespoke advisory and funding solutions tailored to your unique strategic objectives.
          </p>
          <ul className="space-y-4 mb-8 font-body-md text-body-md text-on-surface-variant">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="text-bank-red w-6 h-6 flex-shrink-0" /> 
              <span>Dedicated Relationship Managers</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="text-bank-red w-6 h-6 flex-shrink-0" /> 
              <span>Deep Market Insights</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="text-bank-red w-6 h-6 flex-shrink-0" /> 
              <span>Transparent Advisory Process</span>
            </li>
          </ul>
          <a className="inline-flex items-center text-bank-red font-label-lg text-label-lg hover:underline group" href="#">
            Meet Our Team <ArrowRight className="ml-1 w-[18px] h-[18px] group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        <div className="rounded-xl overflow-hidden shadow-md border border-outline-variant">
          <img alt="Our Team" className="w-full h-auto object-cover aspect-[4/3]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBB3k_Qg8yYk0q0y5wX8hjxIaPlrZw3eJqbxkuik87IJEATtstwxyt8NF9d75LpUg7462Uzbabs6k-hl98fo2Ecnjnm0ZSnC9NFqZVtx6dG9txha5ExaqVqHeTHC9jnXvxCDkLEJcAZEs5ubuDwoJbMM7pJuKJvVWSyq64dUZkWNdnDUbfw5PCVZ3fTX3IHeuK05ZfGl76W4S2LcWIqrGaE03ydMHUkqttX3aI6HmoQ_MNJjScxeREQJgNs-dCAFTZwi0IH4enR9dQ" />
        </div>
      </div>
    </section>
  );
}
