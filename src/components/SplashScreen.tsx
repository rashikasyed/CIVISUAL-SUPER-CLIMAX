import { motion } from 'motion/react';

export function SplashScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-8 text-center"
      >
        <h1 className="text-4xl font-black tracking-tighter text-[#1A202C]">CIVISUAL</h1>
        <div className="mt-2 flex items-center justify-center gap-2">
          <div className="h-1 w-12 rounded-full bg-[#FF6B00]" />
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1A202C]/40">Smart Construction</p>
          <div className="h-1 w-12 rounded-full bg-[#FF6B00]" />
        </div>
      </motion.div>

      <motion.div 
        className="absolute bottom-12 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{ 
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2
              }}
              className="h-1.5 w-1.5 rounded-full bg-[#FF6B00]"
            />
          ))}
        </div>
        <p className="text-[10px] font-bold text-[#1A202C]/20 uppercase tracking-widest">Initialising Secure Protocol</p>
      </motion.div>
    </motion.div>
  );
}
