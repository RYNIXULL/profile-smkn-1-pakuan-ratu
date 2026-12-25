import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, ShieldCheck, Clock } from 'lucide-react';

interface MaintenancePageProps {
  message?: string;
}

const FLOATING_PARTICLES = [
  { left: '10%', size: 6, delay: 0, duration: 9 },
  { left: '22%', size: 10, delay: 1.4, duration: 12 },
  { left: '36%', size: 5, delay: 0.7, duration: 10 },
  { left: '52%', size: 8, delay: 2.1, duration: 11 },
  { left: '68%', size: 6, delay: 0.3, duration: 9.5 },
  { left: '80%', size: 11, delay: 1.8, duration: 13 },
  { left: '90%', size: 7, delay: 1.0, duration: 10.5 },
];

export const MaintenancePage: React.FC<MaintenancePageProps> = ({ message }) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#061A16] via-[#0B2B26] to-[#071E1A] flex items-center justify-center p-5 sm:p-8 select-none">
      {/* 1. Ambient Orbiting Aurora Orbs */}
      <motion.div
        animate={{
          x: [0, 90, -50, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.2, 0.95, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full bg-emerald-500/20 blur-[110px]"
      />
      <motion.div
        animate={{
          x: [0, -80, 60, 0],
          y: [0, 70, -50, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-36 -right-24 w-[480px] h-[480px] rounded-full bg-teal-400/20 blur-[120px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.12, 0.24, 0.12],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-emerald-300/15 blur-[130px]"
      />

      {/* 2. Subtle Animated Grid Overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.25) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* 3. Drifting Floating Particles */}
      {FLOATING_PARTICLES.map((p, idx) => (
        <motion.span
          key={idx}
          initial={{ y: '105vh', opacity: 0 }}
          animate={{ y: '-15vh', opacity: [0, 0.55, 0.55, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: p.left, width: p.size, height: p.size }}
          className="pointer-events-none absolute bottom-0 rounded-full bg-emerald-300/50 shadow-[0_0_12px_rgba(110,231,183,0.6)]"
        />
      ))}

      {/* 4. Main Frosted Glassmorphism Card */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-xl w-full p-8 sm:p-12 rounded-[2rem] bg-white/[0.08] backdrop-blur-2xl border border-white/20 shadow-[0_30px_90px_rgba(0,0,0,0.45)] text-center space-y-7 overflow-hidden"
      >
        {/* Top Luminous Edge Highlight */}
        <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/70 to-transparent" />

        {/* Levitating Logo with Dual Rotating Rings */}
        <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
          {/* Outer rotating dashed ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-dashed border-emerald-300/40"
          />
          {/* Inner counter-rotating ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-2.5 rounded-full border border-teal-200/30 border-t-emerald-300/90"
          />
          {/* Levitating school logo */}
          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-20 h-20 rounded-2xl bg-white/95 p-2.5 shadow-[0_12px_35px_rgba(16,185,129,0.3)] flex items-center justify-center"
          >
            <img
              src="/images/logo/logo-sekolah.webp"
              alt="Logo SMKN 1 Pakuan Ratu"
              className="w-full h-full object-contain"
            />
          </motion.div>
        </div>

        {/* Animated Status Pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 text-xs font-semibold tracking-wide"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          <Wrench className="w-3.5 h-3.5 text-emerald-300" />
          <span>Mode Pemeliharaan Sementara</span>
        </motion.div>

        {/* Headline & Description */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="space-y-3"
        >
          <h1 className="editorial-title text-3xl sm:text-4xl font-bold text-white leading-tight tracking-tight">
            Website Sedang Dalam Pembaruan
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed max-w-md mx-auto">
            {message ||
              'Portal resmi SMK Negeri 1 Pakuan Ratu sedang dalam tahap pemeliharaan dan pembaruan konten oleh tim pengelola sekolah. Silakan kunjungi kembali beberapa saat lagi.'}
          </p>
        </motion.div>

        {/* Animated Shimmering Progress Track */}
        <div className="max-w-sm mx-auto space-y-2.5 pt-1">
          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden border border-white/10">
            <motion.div
              animate={{ x: ['-100%', '220%'] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-emerald-400 to-teal-200 shadow-[0_0_16px_rgba(52,211,153,0.8)]"
            />
          </div>
          <div className="flex items-center justify-center gap-5 text-[11px] text-emerald-200/75">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-300" />
              <span>Pembaruan Konten</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span>Sistem Terlindungi</span>
            </span>
          </div>
        </div>

        {/* Footer Identity */}
        <div className="pt-5 border-t border-white/10 space-y-1">
          <p className="text-xs font-bold tracking-wider uppercase text-white/90">
            SMK Negeri 1 Pakuan Ratu
          </p>
          <p className="text-[11px] text-emerald-200/70">
            Kabupaten Way Kanan, Lampung • BERAKHLAK! CERDAS! KOMPETITIF!
          </p>
        </div>
      </motion.div>
    </div>
  );
};
