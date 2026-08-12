import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col w-full relative overflow-hidden bg-background min-h-[calc(100vh-64px)]">
      <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-secondary-fixed/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-tertiary-fixed/40 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>
      
      <section className="w-full max-w-container-max mx-auto px-margin-desktop py-stack-lg lg:py-[80px] flex flex-col lg:flex-row items-center gap-stack-lg relative z-10">
        <div className="flex flex-col flex-1 w-full gap-stack-md lg:pr-stack-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface shadow-sm border border-outline-variant/30 w-fit mb-4">
            <span className="w-2 h-2 rounded-full bg-error animate-pulse"></span>
            <span className="font-label-caps text-on-surface-variant">Live Global Risk Intelligence</span>
          </div>
          
          <h1 className="font-headline-display text-on-surface tracking-tight leading-[1.1]">
            Travel Smarter.<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Travel Safer.</span>
          </h1>
          
          <p className="font-body-lg text-on-surface-variant max-w-xl mt-4">
            Analyze destination risks before you travel and make informed decisions with a single, intelligent risk assessment covering security, health, and environment.
          </p>
          
          <div className="flex flex-wrap items-center gap-stack-md mt-stack-md">
            <Link to="/analyze" className="px-8 py-4 bg-primary hover:bg-on-primary-fixed text-on-primary font-headline-sm rounded-xl transition-all shadow-md hover:shadow-lg active:scale-[0.98] flex items-center gap-2">
              Analyze My Trip
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </Link>
            <Link to="/destinations" className="px-8 py-4 bg-surface hover:bg-surface-container text-primary font-headline-sm rounded-xl transition-all border border-outline-variant/30 shadow-sm active:scale-[0.98]">
              Explore Destinations
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
