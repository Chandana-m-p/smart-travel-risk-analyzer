import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import clsx from 'clsx';

export default function RiskResult() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:8081/api/analyses/${id}`)
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to load risk analysis.');
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="p-8 text-center text-on-surface-variant">Analyzing...</div>;
  if (error || !data) return <div className="p-8 text-center text-error font-bold">{error || 'Not found'}</div>;

  const getRiskColor = (level) => {
    switch(level) {
      case 'VERY LOW': return 'bg-outline text-on-primary';
      case 'LOW': return 'bg-outline text-on-primary';
      case 'MEDIUM': return 'bg-secondary text-on-primary';
      case 'HIGH': return 'bg-error text-on-error';
      case 'CRITICAL': return 'bg-error text-on-error';
      default: return 'bg-outline text-on-primary';
    }
  };
  
  const getCategoryColor = (score) => {
    if (score >= 66) return 'error';
    if (score >= 46) return 'secondary';
    return 'outline';
  };

  const getCategoryIcon = (cat) => {
    const icons = {
      security: 'security',
      crime: 'gavel',
      weather: 'partly_cloudy_day',
      health: 'medical_services',
      transportation: 'commute',
      political: 'account_balance'
    };
    return icons[cat] || 'info';
  };

  return (
    <div className="flex flex-col w-full relative">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary-fixed/30 rounded-full blur-[120px] -z-10 mix-blend-multiply opacity-50 pointer-events-none"></div>
      
      <div className="w-full px-margin-desktop py-stack-lg max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-stack-md relative z-10">
        <div className="flex flex-col gap-base">
          <div className="flex items-center gap-stack-sm text-body-sm font-data-mono text-secondary uppercase tracking-widest font-semibold">
            <span className="material-symbols-outlined text-[16px]">location_on</span>
            Destination Intelligence
          </div>
          <h1 className="font-headline-display text-on-surface">{data.destination}, {data.country}</h1>
          <div className="flex flex-wrap items-center gap-stack-md mt-base font-data-mono text-on-surface-variant">
            <span className="px-3 py-1 bg-surface-container rounded-full text-xs">Analysis #{data.id}</span>
          </div>
        </div>
        <div className="flex gap-stack-sm">
          <button className="px-stack-md py-stack-sm bg-surface-container-high hover:bg-surface-dim text-on-surface rounded-lg font-data-mono text-body-sm transition-colors flex items-center gap-base shadow-sm">
            <span className="material-symbols-outlined text-[18px]">download</span> Export PDF
          </button>
          <Link to="/analyze" className="px-stack-md py-stack-sm bg-primary hover:bg-on-surface text-on-primary rounded-lg font-data-mono text-body-sm transition-colors flex items-center gap-base shadow-md">
            <span className="material-symbols-outlined text-[18px]">refresh</span> Re-Analyze
          </Link>
        </div>
      </div>

      <div className="max-w-container-max mx-auto px-margin-desktop w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter pb-stack-lg relative z-10">
        <div className="lg:col-span-7 flex flex-col gap-gutter">
          <div className="w-full bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden border border-surface-container-highest flex flex-col">
            <div className="w-full aspect-[1.79] bg-surface-dim relative flex items-center justify-center">
              <span className="material-symbols-outlined text-9xl text-surface-tint/50">public</span>
              <div className="absolute inset-0 bg-gradient-to-t from-tertiary-container/90 to-transparent flex flex-col justify-end p-stack-lg text-on-tertiary">
                <div className="flex items-baseline gap-stack-sm mb-base">
                  <span className="font-headline-display">{data.overallScore}</span>
                  <span className="font-headline-sm text-outline-variant">/ 100</span>
                </div>
                <div className="flex items-center gap-stack-sm mb-stack-sm">
                  <span className={clsx("px-stack-sm py-base rounded-md font-label-caps tracking-widest shadow-sm", getRiskColor(data.riskLevel))}>
                    {data.riskLevel} RISK
                  </span>
                </div>
                <p className="font-body-md text-surface-container opacity-90 max-w-md">
                  Overall travel risk detected. Analyzed just now. Review breakdown for specific threats.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-gutter">
          <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-highest p-stack-md flex flex-col gap-stack-md">
            <div className="flex justify-between items-end pb-stack-sm border-b border-surface-container">
              <div>
                <h2 className="font-headline-md text-on-surface">Risk Breakdown</h2>
                <p className="font-body-sm text-on-surface-variant">Categorical threat analysis.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-stack-sm">
              {[
                { name: 'Security', key: 'security' },
                { name: 'Crime', key: 'crime' },
                { name: 'Weather', key: 'weather' },
                { name: 'Health', key: 'health' },
                { name: 'Transportation', key: 'transportation' },
                { name: 'Political Stability', key: 'political' }
              ].map(cat => {
                const score = data[cat.key];
                const colorTheme = getCategoryColor(score);
                const colorCls = colorTheme === 'error' ? 'text-error bg-error' : colorTheme === 'secondary' ? 'text-secondary bg-secondary' : 'text-outline bg-outline';
                const textCls = colorTheme === 'error' ? 'text-error' : colorTheme === 'secondary' ? 'text-secondary' : 'text-outline';
                const hoverCls = colorTheme === 'error' ? 'hover:bg-error-container/10 hover:border-error/20' : colorTheme === 'secondary' ? 'hover:bg-secondary-container/10 hover:border-secondary/20' : 'hover:bg-outline/10 hover:border-outline/20';

                return (
                  <div key={cat.key} className={clsx("bg-surface-container-low rounded-lg p-stack-md relative overflow-hidden group transition-colors border border-transparent", hoverCls)}>
                    <div className={clsx("absolute left-0 top-0 bottom-0 w-1", colorCls.split(' ')[1])}></div>
                    <div className="flex justify-between items-start mb-stack-sm">
                      <span className={clsx("material-symbols-outlined", textCls)}>{getCategoryIcon(cat.key)}</span>
                      <span className="font-data-mono text-body-sm font-bold text-on-surface">{score}</span>
                    </div>
                    <h4 className="font-body-md font-medium text-on-surface">{cat.name}</h4>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-error-container/20 rounded-xl shadow-sm border border-error/10 p-stack-md flex flex-col gap-stack-md">
            <h3 className="font-headline-sm text-error flex items-center gap-base">
              <span className="material-symbols-outlined">sos</span> Emergency Contacts
            </h3>
            <div className="grid grid-cols-3 gap-stack-sm">
              <div className="bg-surface-container-lowest rounded-lg p-stack-sm flex flex-col items-center justify-center text-center shadow-sm border border-surface-container-highest">
                <span className="font-data-mono text-headline-sm text-on-surface font-bold">{data.emergencyPolice || 'N/A'}</span>
                <span className="font-label-caps text-on-surface-variant mt-1">Police</span>
              </div>
              <div className="bg-surface-container-lowest rounded-lg p-stack-sm flex flex-col items-center justify-center text-center shadow-sm border border-surface-container-highest">
                <span className="font-data-mono text-headline-sm text-on-surface font-bold">{data.emergencyAmbulance || 'N/A'}</span>
                <span className="font-label-caps text-on-surface-variant mt-1">Ambulance</span>
              </div>
              <div className="bg-surface-container-lowest rounded-lg p-stack-sm flex flex-col items-center justify-center text-center shadow-sm border border-surface-container-highest">
                <span className="font-data-mono text-headline-sm text-on-surface font-bold">{data.emergencyFire || 'N/A'}</span>
                <span className="font-label-caps text-on-surface-variant mt-1">Fire</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-container-max mx-auto px-margin-desktop w-full pb-stack-lg relative z-10">
        <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-highest p-stack-md lg:p-stack-lg">
          <h2 className="font-headline-md text-on-surface mb-stack-md">Key Intelligence Briefing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <div className="flex flex-col gap-stack-sm">
              {data.factors?.map((factor, i) => (
                 <div key={i} className="flex items-start gap-stack-sm p-stack-md bg-surface rounded-lg border-l-4 border-error shadow-sm">
                  <span className="material-symbols-outlined text-error mt-1">warning</span>
                  <div>
                    <h4 className="font-headline-sm text-on-surface">Risk Factor</h4>
                    <p className="font-body-sm text-on-surface-variant mt-base">{factor}</p>
                  </div>
                </div>
              ))}
              {(!data.contributingFactors || data.contributingFactors.length === 0) && (
                <div className="flex items-start gap-stack-sm p-stack-md bg-surface rounded-lg border-l-4 border-outline shadow-sm">
                  <span className="material-symbols-outlined text-outline mt-1">info</span>
                  <div>
                    <h4 className="font-headline-sm text-on-surface">No High Risk Factors</h4>
                    <p className="font-body-sm text-on-surface-variant mt-base">Conditions are generally stable.</p>
                  </div>
                </div>
              )}
               {data.contributingFactors?.map((factor, i) => (
                 <div key={i} className="flex items-start gap-stack-sm p-stack-md bg-surface rounded-lg border-l-4 border-error shadow-sm">
                  <span className="material-symbols-outlined text-error mt-1">warning</span>
                  <div>
                    <h4 className="font-headline-sm text-on-surface">Risk Factor</h4>
                    <p className="font-body-sm text-on-surface-variant mt-base">{factor}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col gap-stack-sm">
               {data.recommendations?.map((rec, i) => (
                 <div key={i} className="flex items-start gap-stack-sm p-stack-md bg-surface rounded-lg border-l-4 border-secondary shadow-sm">
                  <span className="material-symbols-outlined text-secondary mt-1">lightbulb</span>
                  <div>
                    <h4 className="font-headline-sm text-on-surface">Recommendation</h4>
                    <p className="font-body-sm text-on-surface-variant mt-base">{rec}</p>
                  </div>
                </div>
              ))}
               <div className="flex items-start gap-stack-sm p-stack-md bg-surface rounded-lg border-l-4 border-outline shadow-sm">
                  <span className="material-symbols-outlined text-outline mt-1">info</span>
                  <div>
                    <h4 className="font-headline-sm text-on-surface">Destination Context</h4>
                    <p className="font-body-sm text-on-surface-variant mt-base">
                      Languages: {data.languages}. Currency: {data.currency}. Best time to visit: {data.bestTravelSeason}.
                    </p>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
