import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Users, UserPlus, ShieldCheck, AlertCircle } from 'lucide-react';

const TeamManagement = () => {
  const { hackathonId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [teams, setTeams] = useState([]);
  const [hackathon, setHackathon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [teamName, setTeamName] = useState('');
  const [description, setDescription] = useState('');
  const [memberEmails, setMemberEmails] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const hRes = await api.get(`/hackathons/${hackathonId}`);
        setHackathon(hRes.data);
        const tRes = await api.get(`/teams/hackathon/${hackathonId}`);
        setTeams(tRes.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching team data:', error);
        setLoading(false);
      }
    };
    fetchData();
  }, [hackathonId]);

  const handleCreateTeam = async (e) => {
    e.preventDefault();
    try {
      const emails = memberEmails.split(',').map(email => email.trim()).filter(email => email !== '');
      await api.post('/teams', { 
        name: teamName, 
        hackathonId,
        description,
        memberEmails: emails
      });
      alert('Team created and members added! Refreshing...');
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to create team');
    }
  };

  const handleJoinTeam = async (teamId) => {
    try {
      await api.post('/teams/join', { teamId });
      alert('Joined team! Redirecting to submission...');
      navigate(`/submit/${hackathonId}`);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to join team');
    }
  };

  if (loading) return <div className="text-center py-20">Gathering teams...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <header className="text-center">
        <h1 className="text-3xl font-black text-gray-900 mb-2">{hackathon?.title}</h1>
        <p className="text-gray-500 font-medium italic">Create a new team or join an existing squad.</p>
      </header>

      <section className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
        <div className="mb-8 text-center md:text-left">
          <h2 className="text-2xl font-bold text-gray-900">Start Your Own Squad</h2>
          <p className="text-gray-500 text-sm">Become a leader. Start a team and invite others to join your vision.</p>
        </div>
        <form onSubmit={handleCreateTeam} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-700 ml-1">Team Name</label>
              <input
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="e.g. Cyber Punks"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-700 ml-1">Member Emails (comma separated)</label>
              <input
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="friend1@gmail.com, friend2@gmail.com"
                value={memberEmails}
                onChange={(e) => setMemberEmails(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-gray-700 ml-1">Team Description / Project Idea</label>
            <textarea
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all h-24 resize-none"
              placeholder="What are you building? Join us to create..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-100">
            <UserPlus size={22} />
            Initialize Team
          </button>
        </form>
      </section>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <Users className="text-blue-600" />
          Existing Teams ({teams.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {teams.length === 0 ? (
            <div className="col-span-2 text-center py-10 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
              <p className="text-gray-400 font-medium">No teams found. Be the first!</p>
            </div>
          ) : (
            teams.map((t) => (
              <div key={t._id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{t.name}</h3>
                    {t.isApproved && (
                      <span className="flex items-center gap-1 text-[10px] font-black uppercase text-green-600 bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
                        <ShieldCheck size={12} />
                        Approved
                      </span>
                    )}
                  </div>
                  <div className="flex -space-x-2 mb-6">
                    {t.members.map((m, i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-blue-600 uppercase" title={m?.name || 'User'}>
                        {(m?.name || 'U').substring(0, 1)}
                      </div>
                    ))}
                    <div className="w-8 h-8 rounded-full bg-gray-50 border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-400">
                      +{t.members.length}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleJoinTeam(t._id)}
                  className="w-full py-2.5 bg-gray-50 text-gray-900 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all text-sm"
                >
                  Request to Join
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamManagement;
