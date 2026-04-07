import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Globe, Play, FileUp, Send, CheckCircle } from 'lucide-react';

const Submission = () => {
  const { hackathonId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [hackathon, setHackathon] = useState(null);
  const [formData, setFormData] = useState({ githubLink: '', demoLink: '', fileUrl: '' });
  const [loading, setLoading] = useState(true);
  const [team, setTeam] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const hRes = await api.get(`/hackathons/${hackathonId}`);
        setHackathon(hRes.data);
        
        // Find which team the user is in for this hackathon
        const tRes = await api.get(`/teams/hackathon/${hackathonId}`);
        const userTeam = tRes.data.find(t => t.members.some(m => m._id === user._id));
        setTeam(userTeam);
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };
    fetchData();
  }, [hackathonId, user._id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!team) return alert('You must be in a team to submit');
    
    try {
      await api.post('/submissions', {
        ...formData,
        teamId: team._id,
        hackathonId
      });
      alert('Project submitted successfully!');
      navigate('/dashboard');
    } catch (error) {
      alert(error.response?.data?.message || 'Submission failed');
    }
  };

  if (loading) return <div className="text-center py-20">Preparing submission portal...</div>;

  if (!team) {
    return (
      <div className="max-w-md mx-auto mt-20 p-10 bg-white rounded-3xl shadow-xl border border-gray-100 text-center">
        <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
           <Globe size={32} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">No Team Found</h2>
        <p className="text-gray-500 mb-8">You need to join or create a team before you can submit your project.</p>
        <button onClick={() => navigate(`/teams/${hackathonId}`)} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold">
          Go to Team Management
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-10 space-y-8">
      <div className="bg-gradient-to-br from-gray-900 to-blue-900 p-10 rounded-3xl text-white relative overflow-hidden">
        <div className="relative z-10">
          <span className="text-blue-400 text-xs font-black uppercase tracking-widest mb-2 block">Final Phase</span>
          <h1 className="text-4xl font-black mb-2">Submit Your Project</h1>
          <p className="text-gray-400 font-medium">Team: <span className="text-white">{team.name}</span> • Event: <span className="text-white">{hackathon?.title}</span></p>
        </div>
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-blue-500 opacity-10 rounded-full blur-3xl" />
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 space-y-6">
        <div className="space-y-1.5">
          <label className="text-sm font-bold text-gray-700 ml-1">GitHub Repository Link</label>
          <div className="relative group">
            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input
              className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
              placeholder="https://github.com/your-username/your-repo"
              value={formData.githubLink}
              onChange={(e) => setFormData({...formData, githubLink: e.target.value})}
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-bold text-gray-700 ml-1">Live Demo / Prototype Link (Optional)</label>
          <div className="relative group">
            <Play className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input
              className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
              placeholder="https://your-demo.vercel.app"
              value={formData.demoLink}
              onChange={(e) => setFormData({...formData, demoLink: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-bold text-gray-700 ml-1">Presentation PDF URL (Optional)</label>
          <div className="relative group">
            <FileUp className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input
              className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
              placeholder="http://example.com/slides.pdf"
              value={formData.fileUrl}
              onChange={(e) => setFormData({...formData, fileUrl: e.target.value})}
            />
          </div>
        </div>

        <button className="w-full py-4 bg-blue-600 text-white font-black text-lg rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center justify-center gap-3">
          Deploy Project
          <Send size={22} />
        </button>
        
        <p className="text-center text-xs text-gray-400 font-medium">By submitting, you agree that your code will be visible to judges for scoring.</p>
      </form>
    </div>
  );
};

export default Submission;
