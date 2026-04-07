import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { User, Mail, Briefcase, Code, Link as LinkIcon, Save, CheckCircle } from 'lucide-react';
import { FadeIn, SlideIn } from '../components/Animations';

const Profile = () => {
  const { user, setUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || '',
    skills: user?.skills?.join(', ') || '',
    portfolioUrl: user?.portfolioUrl || '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const skillsArray = formData.skills.split(',').map(s => s.trim()).filter(s => s !== '');
      const { data } = await api.put('/users/profile', {
        ...formData,
        skills: skillsArray
      });
      setUser(data);
      localStorage.setItem('user', JSON.stringify(data));
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10">
      <SlideIn direction="down">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 text-blue-600 mb-4">
            <User size={40} />
          </div>
          <h1 className="text-3xl font-black text-gray-900">Your Professional Profile</h1>
          <p className="text-gray-500 mt-2">Manage your presence on HackHearth</p>
        </div>
      </SlideIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <FadeIn delay={0.2}>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <CheckCircle size={18} className="text-green-500" />
                Account Status
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase">Role</label>
                  <div className="mt-1 font-semibold text-blue-700 bg-blue-50 px-3 py-1 rounded-full inline-block">
                    {user?.role}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase">Email</label>
                  <p className="text-gray-900 font-medium">{user?.email}</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="md:col-span-2">
          <FadeIn delay={0.4}>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      name="name"
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Portfolio URL</label>
                  <div className="relative">
                    <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      name="portfolioUrl"
                      type="url"
                      placeholder="https://github.com/yourname"
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      value={formData.portfolioUrl}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Bio</label>
                <textarea
                  name="bio"
                  placeholder="Tell us about yourself..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all h-32 resize-none"
                  value={formData.bio}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Skills (comma separated)</label>
                <div className="relative">
                  <Code className="absolute left-3 top-4 text-gray-400" size={18} />
                  <input
                    name="skills"
                    placeholder="React, Node.js, AI, Design..."
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    value={formData.skills}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-4">
                {message && <span className="text-green-600 font-bold animate-pulse">{message}</span>}
                <button
                  type="submit"
                  disabled={loading}
                  className="ml-auto bg-blue-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2"
                >
                  {loading ? 'Saving...' : 'Save Profile'}
                  <Save size={18} />
                </button>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </div>
  );
};

export default Profile;
