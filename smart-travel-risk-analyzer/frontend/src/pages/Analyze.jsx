import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import clsx from 'clsx';

export default function Analyze() {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  
  const [formData, setFormData] = useState({
    destinationId: '',
    travelDate: '',
    duration: 5,
    travelType: 'business',
    travelerProfile: 'frequent'
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Fetch destinations for dropdown
    axios.get('http://localhost:8081/api/destinations')
      .then(res => {
        setDestinations(res.data);
        if (res.data.length > 0) {
          setFormData(prev => ({ ...prev, destinationId: res.data[0].id }));
        }
      })
      .catch(err => console.error("Failed to load destinations", err));
  }, []);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!formData.destinationId || !formData.travelDate || !formData.duration) {
      setError('Please fill in all fields');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const res = await axios.post('http://localhost:8081/api/analyze', formData);
      navigate(`/analysis/${res.data.id}`);
    } catch (err) {
      console.error(err);
      setError('Analysis failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-container-max mx-auto px-margin-desktop py-stack-lg gap-stack-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary-fixed/30 rounded-full blur-[120px] -z-10 mix-blend-multiply opacity-50 translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
      
      <div className="flex flex-col gap-stack-sm max-w-3xl pt-margin-desktop relative z-10">
        <div className="flex items-center gap-stack-md mb-stack-md">
          <div className="w-12 h-[2px] bg-secondary"></div>
          <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Pre-Travel Intelligence</span>
        </div>
        <h1 className="font-headline-display text-headline-display text-on-surface">Analyze Your Trip</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">Enter your travel details to generate a predictive destination risk assessment covering security, health, and geopolitical metrics.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter relative z-10">
        <div className="col-span-1 lg:col-span-7 xl:col-span-8 flex flex-col gap-stack-md">
          <form onSubmit={handleAnalyze} className="bg-surface-container shadow-md rounded-2xl p-stack-lg flex flex-col gap-stack-lg" id="travel-analysis-form">
            {error && <div className="text-error bg-error-container p-3 rounded">{error}</div>}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
              <div className="flex flex-col gap-stack-sm md:col-span-2">
                <label className="font-data-mono text-data-mono text-on-surface-variant">Destination</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-stack-md top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary transition-colors">search</span>
                  <select 
                    className="w-full bg-surface shadow-sm rounded-lg pl-[48px] pr-stack-md py-stack-md font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:shadow-md transition-all appearance-none"
                    value={formData.destinationId}
                    onChange={(e) => setFormData({...formData, destinationId: e.target.value})}
                  >
                    <option value="">Select a destination</option>
                    {destinations.map(d => (
                      <option key={d.id} value={d.id}>{d.name}, {d.country}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="flex flex-col gap-stack-sm">
                <label className="font-data-mono text-data-mono text-on-surface-variant">Departure Date</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-stack-md top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary transition-colors">calendar_today</span>
                  <input 
                    className="w-full bg-surface shadow-sm rounded-lg pl-[48px] pr-stack-md py-stack-md font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:shadow-md transition-all" 
                    type="date"
                    value={formData.travelDate}
                    onChange={(e) => setFormData({...formData, travelDate: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="flex flex-col gap-stack-sm">
                <label className="font-data-mono text-data-mono text-on-surface-variant">Duration (Days)</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-stack-md top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary transition-colors">schedule</span>
                  <input 
                    className="w-full bg-surface shadow-sm rounded-lg pl-[48px] pr-stack-md py-stack-md font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:shadow-md transition-all" 
                    type="number" min="1"
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: parseInt(e.target.value) || ''})}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-stack-sm">
              <label className="font-data-mono text-data-mono text-on-surface-variant">Travel Type</label>
              <div className="flex flex-wrap gap-stack-sm">
                {['solo', 'family', 'business', 'adventure', 'backpacking'].map(type => (
                  <button 
                    key={type}
                    type="button"
                    onClick={() => setFormData({...formData, travelType: type})}
                    className={clsx(
                      "font-label-caps text-label-caps px-stack-md py-stack-sm rounded-full transition-all capitalize",
                      formData.travelType === type 
                        ? "bg-primary text-on-primary shadow-md" 
                        : "bg-surface text-on-surface shadow-sm hover:bg-surface-container-high"
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-stack-sm">
              <label className="font-data-mono text-data-mono text-on-surface-variant">Traveler Profile</label>
              <div className="flex flex-wrap gap-stack-sm">
                {['first-time', 'frequent'].map(profile => (
                  <button 
                    key={profile}
                    type="button"
                    onClick={() => setFormData({...formData, travelerProfile: profile})}
                    className={clsx(
                      "font-label-caps text-label-caps px-stack-md py-stack-sm rounded-full transition-all capitalize",
                      formData.travelerProfile === profile 
                        ? "bg-primary text-on-primary shadow-md" 
                        : "bg-surface text-on-surface shadow-sm hover:bg-surface-container-high"
                    )}
                  >
                    {profile}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-stack-md mt-auto">
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-secondary text-on-secondary font-headline-sm text-headline-sm py-stack-md rounded-xl shadow-lg hover:bg-on-secondary-fixed-variant hover:-translate-y-1 transition-all flex items-center justify-center gap-stack-sm group disabled:opacity-70 disabled:hover:-translate-y-0"
              >
                <span>{loading ? 'Analyzing...' : 'Analyze Travel Risk'}</span>
                {!loading && <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>}
              </button>
            </div>
          </form>
        </div>

        <div className="col-span-1 lg:col-span-5 xl:col-span-4">
          <div className="bg-surface-container-high shadow-xl rounded-2xl h-full flex flex-col overflow-hidden group">
            <div className="relative h-64 w-full bg-surface-dim overflow-hidden flex items-center justify-center">
              {/* Optional: Add image preview logic here if destination is selected */}
              <span className="material-symbols-outlined text-6xl text-surface-tint">travel_explore</span>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
              
              <div className="absolute bottom-stack-md left-stack-md right-stack-md flex justify-between items-end">
                <div className="flex flex-col gap-base">
                  <span className="font-label-caps text-label-caps text-on-primary/80 uppercase">Target Location</span>
                  <h3 className="font-headline-md text-headline-md text-on-primary">
                    {formData.destinationId ? destinations.find(d => d.id == formData.destinationId)?.name : 'Select a location'}
                  </h3>
                </div>
              </div>
            </div>
            
            <div className="p-stack-lg flex flex-col gap-stack-md flex-grow bg-surface-container-highest">
              <div className="flex justify-between items-center">
                <span className="font-data-mono text-data-mono text-on-surface">Live Intelligence Preview</span>
                <span className="material-symbols-outlined text-secondary text-[18px] animate-pulse">sensors</span>
              </div>
              
              <div className="grid grid-cols-2 gap-stack-md mt-stack-sm">
                <div className="bg-surface shadow-sm rounded-lg p-stack-md flex flex-col gap-base">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">medical_services</span>
                  <span className="font-label-caps text-label-caps text-on-surface-variant uppercase mt-base">Health Risk</span>
                  <div className="w-full h-1 bg-surface-container rounded-full mt-base overflow-hidden">
                    <div className="w-[65%] h-full bg-secondary-fixed-dim rounded-full"></div>
                  </div>
                </div>
                
                <div className="bg-surface shadow-sm rounded-lg p-stack-md flex flex-col gap-base">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">policy</span>
                  <span className="font-label-caps text-label-caps text-on-surface-variant uppercase mt-base">Political</span>
                  <div className="w-full h-1 bg-surface-container rounded-full mt-base overflow-hidden">
                    <div className="w-[40%] h-full bg-secondary rounded-full"></div>
                  </div>
                </div>
                
                <div className="bg-surface shadow-sm rounded-lg p-stack-md flex flex-col gap-base col-span-2">
                  <div className="flex items-center gap-stack-sm">
                    <span className="material-symbols-outlined text-on-surface-variant text-[20px]">info</span>
                    <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Insight</span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface mt-stack-sm">
                    Fill out the form and analyze to see the full threat assessment for your selected location.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
