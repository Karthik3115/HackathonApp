import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Plus, Check, ExternalLink, Award, FileText, Users, Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeIn, SlideIn, ScaleIn } from '../components/Animations';

const OrganizerStats = ({ hackathonId }) => {
  const [stats, setStats] = useState({ totalTeams: 0, totalSubmissions: 0, avgScore: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get(`/hackathons/stats/${hackathonId}`);
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };
    fetchStats();
  }, [hackathonId]);

  return (
    <div className="grid grid-cols-3 gap-4 mt-4">
      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
        <div className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">Teams</div>
        <div className="text-xl font-black text-blue-900">{stats.totalTeams}</div>
      </div>
      <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-100">
        <div className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">Submissions</div>
        <div className="text-xl font-black text-indigo-900">{stats.totalSubmissions}</div>
      </div>
      <div className="bg-purple-50 p-3 rounded-xl border border-purple-100">
        <div className="text-[10px] font-bold text-purple-600 uppercase tracking-wider">Avg Score</div>
        <div className="text-xl font-black text-purple-900">{stats.avgScore}</div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { user } = useAuth();
  const [hackathons, setHackathons] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  // Organizer: Create Hackathon Form State
  const [newHackathon, setNewHackathon] = useState({ title: '', description: '', deadline: '' });

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (user.role === 'Organizer') {
          const { data } = await api.get('/hackathons');
          setHackathons(data.filter(h => h.organizerId._id === user._id));
        } else if (user.role === 'Participant') {
          const { data } = await api.get('/hackathons');
          setHackathons(data);
        } else if (user.role === 'Judge') {
          const { data } = await api.get('/hackathons');
          setHackathons(data);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const handleCreateHackathon = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/hackathons', newHackathon);
      setHackathons([...hackathons, data]);
      setNewHackathon({ title: '', description: '', deadline: '' });
    } catch (error) {
      alert('Failed to create hackathon');
    }
  };

  if (loading) return <div className="text-center py-20">Loading your space...</div>;

  return (
    <div className="space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-gray-900 leading-tight">
            Hi, {user.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-500 mt-2 font-medium">Your {user.role.toLowerCase()} command center.</p>
        </div>
      </header>

      {user.role === 'Organizer' && (
        <FadeIn>
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <Calendar className="text-blue-600" />
              Your Hackathons
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {hackathons.map(h => (
                <div key={h._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-all">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{h.title}</h3>
                    <p className="text-gray-500 text-sm line-clamp-2 mb-4">{h.description}</p>
                    <div className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded inline-block">
                      Deadline: {new Date(h.deadline).toLocaleDateString()}
                    </div>
                  </div>
                  
                  <OrganizerStats hackathonId={h._id} />

                  <div className="mt-6 flex gap-2">
                    <Link to={`/leaderboard/${h._id}`} className="flex-1 text-center py-2 bg-gray-900 text-white rounded-lg text-sm font-bold hover:bg-gray-800 transition-colors">
                      Results
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 h-fit sticky top-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Plus className="text-blue-600" />
              Launch New Event
            </h2>
            <form onSubmit={handleCreateHackathon} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">Title</label>
                <input
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  value={newHackathon.title}
                  onChange={(e) => setNewHackathon({...newHackathon, title: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">Description</label>
                <textarea
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all h-24 resize-none"
                  value={newHackathon.description}
                  onChange={(e) => setNewHackathon({...newHackathon, description: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">Deadline</label>
                <input
                  type="date"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  value={newHackathon.deadline}
                  onChange={(e) => setNewHackathon({...newHackathon, deadline: e.target.value})}
                  required
                />
              </div>
              <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 mt-2">
                Create Event
              </button>
            </form>
          </div>
        </section>
        </FadeIn>
      )}

      {(user.role === 'Participant' || user.role === 'Judge') && (
        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <Award className="text-blue-600" />
              {user.role === 'Judge' ? 'Events to Judge' : 'Available Hackathons'}
            </h2>
            <Link to="/" className="text-blue-600 font-bold hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {hackathons.slice(0, 3).map(h => (
              <div key={h._id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
                <div className="h-40 bg-gradient-to-br from-indigo-500 to-blue-700 p-8 flex items-end">
                   <h3 className="text-white text-xl font-bold line-clamp-2 leading-tight">{h.title}</h3>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between text-sm text-gray-500 font-medium">
                    <span className="flex items-center gap-2"><Clock size={16}/> Ends {new Date(h.deadline).toLocaleDateString()}</span>
                  </div>
                  <Link
                    to={user.role === 'Judge' ? `/judge-portal/${h._id}` : `/teams/${h._id}`}
                    className="flex items-center justify-center gap-2 w-full py-3 bg-gray-50 text-gray-900 rounded-2xl font-bold hover:bg-blue-600 hover:text-white transition-all"
                  >
                    {user.role === 'Judge' ? 'Grade Projects' : 'Register Now'}
                    <ExternalLink size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Dashboard;
