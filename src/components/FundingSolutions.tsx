import { ArrowRight, Building2, ChevronRight, Store, CircleDollarSign, Landmark, Building, Home, User } from 'lucide-react';

export function FundingSolutions() {
  return (
    <section className="py-16 bg-surface-container-lowest border-b border-outline-variant">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="mb-12 md:flex justify-between items-end">
          <div>
            <h2 className="font-headline-lg text-headline-lg md:font-headline-lg md:text-headline-lg text-bank-navy mb-4">Funding Solutions</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">Tailored financial products designed to support your business growth and personal ambitions.</p>
          </div>
          <button className="mt-4 md:mt-0 text-bank-red font-label-lg text-label-lg flex items-center hover:underline group">
            View All Products <ArrowRight className="ml-1 w-[20px] h-[20px] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="col-span-1 md:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 hover:shadow-lg transition-all group relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-64 h-64 bg-surface-container-low rounded-bl-full -z-10 group-hover:bg-primary-fixed-dim transition-colors duration-500 opacity-30"></div>
            <Building2 className="text-bank-red w-10 h-10 mb-6" />
            <h3 className="font-headline-md text-headline-md text-bank-navy mb-3">Project Funding</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6 max-w-md">Comprehensive financing solutions for large-scale infrastructure, real estate, and industrial projects from inception to completion.</p>
            <a className="inline-flex items-center text-bank-red font-label-lg text-label-lg group-hover:underline" href="#">
              Learn more <ChevronRight className="ml-1 w-[18px] h-[18px]" />
            </a>
          </div>
          
          <div className="col-span-1 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 hover:shadow-lg transition-all group shadow-sm">
            <Store className="text-bank-red w-8 h-8 mb-4" />
            <h3 className="font-headline-md text-headline-md text-bank-navy mb-2 text-xl">Business Loans</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-4">Unsecured and secured capital to fuel expansion and operational needs.</p>
            <a className="inline-flex items-center text-bank-navy font-label-lg text-label-lg group-hover:text-bank-red transition-colors" href="#">
              Apply Now <ChevronRight className="ml-1 w-[16px] h-[16px]" />
            </a>
          </div>
          
          <div className="col-span-1 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 hover:shadow-lg transition-all group shadow-sm">
            <CircleDollarSign className="text-bank-red w-8 h-8 mb-4" />
            <h3 className="font-headline-md text-headline-md text-bank-navy mb-2 text-xl">Working Capital</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-4">Maintain smooth daily operations with flexible finance options.</p>
            <a className="inline-flex items-center text-bank-navy font-label-lg text-label-lg group-hover:text-bank-red transition-colors" href="#">
              Learn more <ChevronRight className="ml-1 w-[16px] h-[16px]" />
            </a>
          </div>
          
          <div className="col-span-1 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 hover:shadow-lg transition-all group shadow-sm">
            <Landmark className="text-bank-red w-8 h-8 mb-4" />
            <h3 className="font-headline-md text-headline-md text-bank-navy mb-2 text-xl">Overdraft Facilities</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-4">Revolving credit lines to manage cash flow gaps efficiently.</p>
            <a className="inline-flex items-center text-bank-navy font-label-lg text-label-lg group-hover:text-bank-red transition-colors" href="#">
              Learn more <ChevronRight className="ml-1 w-[16px] h-[16px]" />
            </a>
          </div>
          
          <div className="col-span-1 bg-surface-container-low border border-outline-variant rounded-xl p-6 md:p-8 shadow-sm">
            <h3 className="font-label-lg text-label-lg text-on-surface-variant uppercase tracking-wide mb-6 border-b border-outline-variant pb-2">Individual Lending</h3>
            <ul className="space-y-4">
              <li>
                <a className="flex items-center justify-between group" href="#">
                  <div className="flex items-center gap-3">
                    <Building className="text-bank-red group-hover:text-bank-navy transition-colors w-6 h-6" />
                    <span className="font-label-lg text-label-lg text-bank-navy group-hover:text-bank-red transition-colors">Loan Against Property</span>
                  </div>
                  <ArrowRight className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity w-5 h-5" />
                </a>
              </li>
              <li className="h-px bg-outline-variant w-full"></li>
              <li>
                <a className="flex items-center justify-between group" href="#">
                  <div className="flex items-center gap-3">
                    <Home className="text-bank-red group-hover:text-bank-navy transition-colors w-6 h-6" />
                    <span className="font-label-lg text-label-lg text-bank-navy group-hover:text-bank-red transition-colors">Home Loans</span>
                  </div>
                  <ArrowRight className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity w-5 h-5" />
                </a>
              </li>
              <li className="h-px bg-outline-variant w-full"></li>
              <li>
                <a className="flex items-center justify-between group" href="#">
                  <div className="flex items-center gap-3">
                    <User className="text-bank-red group-hover:text-bank-navy transition-colors w-6 h-6" />
                    <span className="font-label-lg text-label-lg text-bank-navy group-hover:text-bank-red transition-colors">Personal Loans</span>
                  </div>
                  <ArrowRight className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity w-5 h-5" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
