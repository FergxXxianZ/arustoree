import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, CheckCircle } from 'lucide-react';

const NAMES = ['Fery', 'Bang Jago', 'Andini Vlog', 'Rina', 'Haryono', 'Dewi Angela', 'Ryan Agustino', 'Maya Maryamah', 'Eko Budi', 'Lina'];
const SERVICES = ['View YouTube', 'Subscriber', 'Jam Tayang', 'Akun Monet', 'Keyword Tool'];

export const LiveOrderNotification = () => {
  const [notification, setNotification] = useState<{ name: string; service: string } | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const name = NAMES[Math.floor(Math.random() * NAMES.length)];
        const service = SERVICES[Math.floor(Math.random() * SERVICES.length)];
        setNotification({ name, service });
        
        setTimeout(() => {
          setNotification(null);
        }, 5000);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          initial={{ opacity: 0, x: -50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="fixed bottom-6 left-6 z-50 glass p-4 rounded-2xl shadow-2xl flex items-center gap-4 max-w-xs border-brand/20"
        >
          <div className="w-10 h-10 bg-brand/20 rounded-full flex items-center justify-center text-brand shrink-0">
            <ShoppingCart size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-white">Order Baru!</p>
            <p className="text-xs text-slate-400">
              <span className="font-medium text-brand">{notification.name}</span> baru saja memesan <span className="font-medium text-slate-200">{notification.service}</span>
            </p>
            <div className="flex items-center gap-1 mt-1">
              <CheckCircle size={10} className="text-brand" />
              <span className="text-[10px] text-slate-500">Verified Order</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
