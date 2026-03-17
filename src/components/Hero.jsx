import React from 'react';
import { Box, Typography, Button, Stack } from '@mui/material';
import { motion } from 'framer-motion';

const stats = [
  { value: '500%+', label: 'Bank Sign-up Growth' },
  { value: '90%', label: 'Cybercrime Response ↓' },
  { value: '4+', label: 'Years PM Experience' },
];

const floatVariants = {
  animate: (i) => ({
    y: [0, -7, 0],
    transition: { duration: 3 + i, ease: 'easeInOut', repeat: Infinity, delay: i * 0.8 },
  }),
};

export default function Hero() {
  return (
    <Box
      id="hero"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(160deg, #edf7f5 0%, #f0f4f1 40%, #f5f0f8 100%)',
        position: 'relative',
        overflow: 'hidden',
        pt: { xs: 10, md: 12 },
        pb: { xs: 6, md: 4 },
        px: { xs: 2, md: 4 },
      }}
    >
      {/* Subtle background blobs */}
      <Box sx={{ position: 'absolute', top: '10%', right: '-5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(13,148,136,0.07) 0%, transparent 70%)', pointerEvents: 'none', animation: 'blobFloat1 10s ease-in-out infinite', '@keyframes blobFloat1': { '0%,100%': { transform: 'scale(1) translate(0,0)' }, '50%': { transform: 'scale(1.06) translate(-20px, 20px)' } } }} />
      <Box sx={{ position: 'absolute', bottom: '5%', left: '-5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 70%)', pointerEvents: 'none', animation: 'blobFloat2 12s ease-in-out infinite reverse', '@keyframes blobFloat2': { '0%,100%': { transform: 'scale(1) translate(0,0)' }, '50%': { transform: 'scale(0.95) translate(15px,-15px)' } } }} />

      <Box sx={{ maxWidth: 1200, mx: 'auto', width: '100%', zIndex: 1, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 340px' }, gap: { xs: 5, md: 9 }, alignItems: 'center' }}>

        {/* Left */}
        <Box>
          {/* Live badge */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 1.75, py: 0.65, background: 'rgba(13,148,136,0.1)', border: '1px solid rgba(13,148,136,0.2)', borderRadius: '100px', mb: 2.5 }}>
              <Box sx={{ width: 6, height: 6, borderRadius: '50%', background: '#0d9488', animation: 'livePulse 2s ease-in-out infinite', '@keyframes livePulse': { '0%,100%': { opacity: 1, transform: 'scale(1)' }, '50%': { opacity: 0.4, transform: 'scale(0.7)' } } }} />
              <Typography sx={{ fontSize: '0.75rem', color: '#0d9488', fontWeight: 500 }}>
                Dev-turned-PM · Open to Opportunities
              </Typography>
            </Box>
          </motion.div>

          {/* Name */}
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}>
            <Typography variant="h1" sx={{ fontSize: { xs: '3rem', md: '5rem' }, lineHeight: 1.02, letterSpacing: '-0.03em', color: 'text.primary', mb: 1.25 }}>
              Akshit Bhawnani
            </Typography>
          </motion.div>

          {/* Subtitle — teal like screenshot */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.5 }}>
            <Typography sx={{ fontSize: '1.25rem', fontWeight: 600, color: '#0d9488', mb: 2 }}>
              Product Manager · Developer
            </Typography>
          </motion.div>

          {/* Description */}
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28, duration: 0.5 }}>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, fontSize: '1.02rem', maxWidth: 580, mb: 3.5 }}>
              Developer-turned-PM who builds{' '}
              <Box component="strong" sx={{ color: 'text.primary', fontWeight: 600 }}>valuable, usable, and feasible</Box>{' '}
              products — backed by data, measured by outcomes. Technical foundation means I can prototype, vibe code, and spin up working apps to validate ideas faster than most.
            </Typography>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.38, duration: 0.5 }}>
            <Stack direction="row" spacing={4} sx={{ mb: 4 }}>
              {stats.map((s, i) => (
                <Box key={i}>
                  <Typography sx={{ fontFamily: '"Syne", sans-serif', fontWeight: 800, fontSize: '1.85rem', color: 'text.primary', lineHeight: 1 }}>
                    {s.value}
                  </Typography>
                  <Typography sx={{ fontSize: '0.72rem', color: 'text.secondary', mt: 0.4, fontWeight: 400 }}>
                    {s.label}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </motion.div>

          {/* CTAs — matching screenshot button style */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.48, duration: 0.5 }}>
            <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
              <Button
                href="mailto:akshitbhawnani@gmail.com"
                variant="contained"
                sx={{ px: 3, py: 1.2, fontSize: '0.92rem', fontWeight: 500, borderRadius: 1.5, '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 6px 20px rgba(13,148,136,0.3)' }, transition: 'all 0.2s' }}
              >
                ✉ Get in Touch
              </Button>
              <Button
                href="https://linkedin.com/in/akshit-bhawnani"
                target="_blank"
                variant="outlined"
                sx={{ px: 2.5, py: 1.2, fontSize: '0.92rem', borderRadius: 1.5, borderColor: 'rgba(0,0,0,0.18)', color: 'text.secondary', '&:hover': { borderColor: '#0d9488', color: '#0d9488', transform: 'translateY(-2px)' }, transition: 'all 0.2s' }}
              >
                LinkedIn ↗
              </Button>
              <Button
                href="#projects"
                variant="outlined"
                sx={{ px: 2.5, py: 1.2, fontSize: '0.92rem', borderRadius: 1.5, borderColor: 'rgba(0,0,0,0.18)', color: 'text.secondary', '&:hover': { borderColor: '#0d9488', color: '#0d9488', transform: 'translateY(-2px)' }, transition: 'all 0.2s' }}
              >
                View Work ↓
              </Button>
            </Stack>
          </motion.div>
        </Box>

        {/* Right — Photo like Aashima's circular crop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}
        >
          {/* Floating badge */}
          <motion.div custom={0} variants={floatVariants} animate="animate" style={{ position: 'absolute', top: 10, right: -10, zIndex: 10 }}>
            <Box sx={{ px: 1.5, py: 0.75, background: '#fff', border: '1px solid rgba(0,0,0,0.1)', borderRadius: 2, boxShadow: '0 4px 14px rgba(0,0,0,0.1)' }}>
              <Typography sx={{ fontSize: '0.7rem', color: 'text.secondary', fontWeight: 500 }}>🚀 Enterprise B2B</Typography>
            </Box>
          </motion.div>
          <motion.div custom={1} variants={floatVariants} animate="animate" style={{ position: 'absolute', top: '44%', left: -16, zIndex: 10 }}>
            <Box sx={{ px: 1.5, py: 0.75, background: '#fff', border: '1px solid rgba(13,148,136,0.2)', borderRadius: 2, boxShadow: '0 4px 14px rgba(0,0,0,0.1)' }}>
              <Typography sx={{ fontSize: '0.7rem', fontWeight: 600 }}>
                ⚡ <Box component="span" sx={{ color: '#0d9488' }}>Dev</Box> → PM
              </Typography>
            </Box>
          </motion.div>

          {/* Circular image — exactly like Aashima's */}
          <Box sx={{
            width: { xs: 260, md: 300 },
            height: { xs: 260, md: 300 },
            borderRadius: '50%',
            overflow: 'hidden',
            border: '4px solid #fff',
            boxShadow: '0 8px 40px rgba(0,0,0,0.14)',
            background: 'linear-gradient(135deg, #1e3a5f, #2d5986)',
            flexShrink: 0,
          }}>
            <Box
              component="img"
              src="/akshit.png"
              alt="Akshit Bhawnani"
              sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </Box>

          {/* Location tag below */}
          <Box sx={{ position: 'absolute', bottom: -12, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', px: 2, py: 0.75, background: '#fff', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '100px', boxShadow: '0 4px 14px rgba(0,0,0,0.08)' }}>
            <Typography sx={{ fontSize: '0.72rem', color: 'text.secondary' }}>
              📍 Bangalore · <Box component="span" sx={{ color: '#0d9488', fontWeight: 600 }}>Available now</Box>
            </Typography>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
}
