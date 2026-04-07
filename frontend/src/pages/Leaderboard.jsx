import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { Award, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { motion } from 'framer-motion';
import { FadeIn, SlideIn } from '../components/Animations';

const Leaderboard = () => {
  const { hackathonId } = useParams();
  const [hackathon, setHackathon] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const hRes = await api.get(`/hackathons/${hackathonId}`);
        setHackathon(hRes.data);
        const lRes = await api.get(`/scores/leaderboard/${hackathonId}`);
        setLeaderboard(lRes.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching leaderboard data:', error);
        setLoading(false);
      }
    };
    fetchData();
  }, [hackathonId]);

  if (loading) return <div className="text-center py-20 font-black text-gray-300 animate-pulse">Calculating Ranks...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <header className="text-center space-y-2">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight flex items-center justify-center gap-3">
          <Award className="text-blue-600" size={40} />
          {hackathon?.title} Leaderboard
        </h1>
        <p className="text-gray-500 font-medium">Real-time rankings based on judge evaluations.</p>
      </header>

      <div className="bg-white rounded-[32px] shadow-2xl border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-900 text-white">
              <th className="p-6 font-black uppercase text-xs tracking-widest pl-10">Rank</th>
              <th className="p-6 font-black uppercase text-xs tracking-widest text-center">Team Name</th>
              <th className="p-6 font-black uppercase text-xs tracking-widest text-center">Innovation</th>
              <th className="p-6 font-black uppercase text-xs tracking-widest text-center">Impact</th>
              <th className="p-6 font-black uppercase text-xs tracking-widest text-center">Design</th>
              <th className="p-6 font-black uppercase text-xs tracking-widest pr-10 text-right">Avg Score</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-20 text-center text-gray-400 italic">No scores finalized yet. Waiting for judges...</td>
              </tr>
            ) : (
              leaderboard.map((team, index) => (
                <FadeIn key={team._id} delay={index * 0.05} as={motion.tr}
                  className={`border-b border-gray-50 transition-all hover:bg-blue-50 ${
                    index === 0 ? 'bg-yellow-50/50' : index === 1 ? 'bg-slate-50/50' : index === 2 ? 'bg-orange-50/50' : ''
                  }`}
                >
                  <td className="p-6 pl-10">
                    <span className={`w-10 h-10 rounded-full flex items-center justify-center font-black ${
                      index === 0 ? 'bg-yellow-500 text-white' : 
                      index === 1 ? 'bg-slate-400 text-white' : 
                      index === 2 ? 'bg-orange-400 text-white' : 
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {index + 1}
                    </span>
                  </td>
                  <td className="p-6 font-bold text-gray-900 text-center">{team.teamName}</td>
                  <td className="p-6 text-center text-gray-500 font-medium">{team.individualAverages.innovation}</td>
                  <td className="p-6 text-center text-gray-500 font-medium">{team.individualAverages.impact}</td>
                  <td className="p-6 text-center text-gray-500 font-medium">{team.individualAverages.design}</td>
                  <td className="p-6 pr-10 text-right">
                    <span className="text-xl font-black text-blue-600">{team.averageScore}</span>
                  </td>
                </FadeIn>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center">
                  <TrendingUp />
              </div>
              <div>
                  <div className="text-xs font-black text-gray-400 uppercase tracking-widest">Highest Innovation</div>
                  <div className="font-bold text-gray-900">{leaderboard[0]?.teamName || 'TBD'}</div>
              </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4 text-center md:text-left">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                  <Minus />
              </div>
              <div>
                  <div className="text-xs font-black text-gray-400 uppercase tracking-widest">Global Avg Score</div>
                  <div className="font-bold text-gray-900">{(leaderboard.reduce((acc, t) => acc + parseFloat(t.averageScore), 0) / (leaderboard.length || 1)).toFixed(2)}</div>
              </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center">
                  <Award />
              </div>
              <div>
                  <div className="text-xs font-black text-gray-400 uppercase tracking-widest">Event Status</div>
                  <div className="font-bold text-gray-900">{hackathon?.status || 'Active'}</div>
              </div>
          </div>
      </div>
    </div>
  );
};

export default Leaderboard;
