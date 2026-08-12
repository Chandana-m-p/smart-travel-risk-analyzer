import { useState, useEffect } from 'react';
import axios from 'axios';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalDestinations: 0, totalAnalyses: 0 });
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app we'd pass auth tokens here
    Promise.all([
      axios.get('http://localhost:8081/api/admin/dashboard'),
      axios.get('http://localhost:8081/api/destinations')
    ]).then(([statsRes, destRes]) => {
      setStats(statsRes.data);
      setDestinations(destRes.data);
      setLoading(false);
    }).catch(err => console.error(err));
  }, []);

  if (loading) return <div className="p-8">Loading dashboard...</div>;

  return (
    <div className="max-w-container-max mx-auto px-margin-desktop py-stack-lg">
      <h1 className="font-headline-display text-on-surface mb-stack-lg">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mb-stack-lg">
        <div className="bg-surface p-6 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col items-center justify-center">
          <span className="font-data-mono text-4xl font-bold text-primary">{stats.totalDestinations}</span>
          <span className="font-label-caps text-on-surface-variant mt-2 uppercase">Total Destinations</span>
        </div>
        <div className="bg-surface p-6 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col items-center justify-center">
          <span className="font-data-mono text-4xl font-bold text-secondary">{stats.totalAnalyses}</span>
          <span className="font-label-caps text-on-surface-variant mt-2 uppercase">Total Analyses Conducted</span>
        </div>
      </div>
      
      <h2 className="font-headline-md text-on-surface mb-stack-md">Manage Destinations</h2>
      
      <div className="bg-surface rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-surface-container-low font-label-caps text-on-surface-variant">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Country</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {destinations.map(d => (
              <tr key={d.id} className="border-t border-outline-variant/20 hover:bg-surface-container-lowest transition-colors">
                <td className="p-4 font-data-mono text-sm">{d.id}</td>
                <td className="p-4 font-body-md font-medium text-on-surface">{d.name}</td>
                <td className="p-4 font-body-md text-on-surface-variant">{d.country}</td>
                <td className="p-4">
                  <button className="text-secondary font-label-caps hover:underline">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
