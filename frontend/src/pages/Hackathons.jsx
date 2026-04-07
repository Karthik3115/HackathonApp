import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';
import { Calendar, Users, ArrowRight, Clock, Trophy } from 'lucide-react';
import { FadeIn, ScaleIn } from '../components/Animations';

const Hackathons = () => {
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHackathons = async () => {
      try {
        const { data } = await api.get('/hackathons');
        setHackathons(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching hackathons:', error);
        setLoading(false);
      }
    };
    fetchHackathons();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-4">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500 font-medium animate-pulse">Loading amazing hackathons...</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <header className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-5xl font-black text-gray-900 tracking-tight">
          Unleash Your <span className="text-blue-600">Innovation</span>
        </h1>
        <p className="text-xl text-gray-500">
          Discover world-class hackathons, build incredible teams, and showcase your projects to the world.
        </p>
      </header>

      {hackathons.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
          <Trophy size={64} className="mx-auto text-gray-200 mb-4" />
          <p className="text-gray-400 text-lg">No hackathons available yet. Stay tuned!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hackathons.map((h, index) => (
            <FadeIn key={h._id} delay={index * 0.1}>
              <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col h-full">
                <div className="h-2 bg-gradient-to-r from-blue-500 to-indigo-600 w-full" />
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">
                      {h.status}
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{h.title}</h2>
                  <p className="text-gray-500 mb-6 line-clamp-3 text-sm leading-relaxed">{h.description}</p>
                  
                  <div className="mt-auto space-y-3">
                    <div className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                      <Calendar size={18} className="text-blue-500" />
                      <span>Ends on {new Date(h.deadline).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                      <Users size={18} className="text-indigo-500" />
                      <span>By {h.organizerId?.name || 'Organizer'}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <Link
                    to={`/teams/${h._id}`}
                    className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition-all group-hover:gap-3"
                  >
                    Join Challenge
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      )}
    </div>
  );
};

export default Hackathons;
