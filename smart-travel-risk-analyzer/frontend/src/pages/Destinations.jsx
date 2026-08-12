import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:8081/api/destinations')
      .then(res => {
        setDestinations(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return <div className="p-8">Loading destinations...</div>;

  return (
    <div className="w-full py-[50px] max-w-container-max mx-auto px-margin-desktop">
      <div className="flex justify-between items-end mb-stack-lg border-b border-outline-variant/20 pb-4">
        <div>
          <h2 className="font-headline-lg text-on-surface">Explore Destinations</h2>
          <p className="font-body-md text-on-surface-variant mt-2">Discover risk profiles for global locations.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {destinations.map(d => (
          <div key={d.id} className="bg-surface rounded-2xl overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow flex flex-col group">
            <div className="h-40 relative flex items-center justify-center bg-surface-dim">
               <span className="material-symbols-outlined text-6xl text-surface-tint">location_city</span>
              <div className="absolute inset-0 bg-gradient-to-t from-tertiary/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <div>
                  <span className="font-headline-sm text-on-primary block leading-tight">{d.name}</span>
                  <span className="font-label-caps text-on-primary/80">{d.country}</span>
                </div>
              </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-sm text-on-surface-variant line-clamp-3 mb-4">{d.description}</p>
              </div>
              <Link to="/analyze" className="w-full py-2.5 text-center bg-surface-container hover:bg-surface-container-high text-primary font-headline-sm text-sm rounded-lg transition-colors border border-outline-variant/20">
                Analyze Trip
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
