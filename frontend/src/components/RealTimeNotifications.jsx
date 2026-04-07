import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { Info, Bell } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { API_BASE_URL } from '../services/api';

const RealTimeNotifications = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const socket = io(API_BASE_URL);

    socket.on('newSubmission', (data) => {
      addNotification(`Team ${data.teamName} just submitted their project!`);
    });

    socket.on('newScore', (data) => {
      addNotification(`A project has been scored! Check the leaderboard.`);
    });

    return () => socket.disconnect();
  }, []);

  const addNotification = (message) => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 5000);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4 max-w-sm w-full">
      <AnimatePresence>
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-gray-900/95 backdrop-blur-md text-white p-5 rounded-2xl shadow-2xl border border-white/10 flex items-start gap-4"
          >
            <div className="p-2 bg-blue-500 rounded-lg">
              <Bell size={18} />
            </div>
            <div className="flex-1">
              <div className="text-xs font-black uppercase tracking-widest text-blue-400 mb-1">Live Update</div>
              <p className="text-sm font-medium leading-relaxed">{n.message}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default RealTimeNotifications;
