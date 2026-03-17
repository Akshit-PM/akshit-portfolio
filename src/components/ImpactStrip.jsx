import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const impacts = [
  { value: '500%+', label: 'Bank Sign-up Growth', color: '#0d9488' },
  { value: '90%+', label: 'Cybercrime Response ↓', color: '#7c3aed' },
  { value: '~75%', label: 'Fraud Rule Cycles ↓', color: '#0f766e' },
  { value: '60%', label: 'Investigation Time ↓', color: '#b45309' },
  { value: '93%', label: 'Pilferage Stopped', color: '#dc2626' },
];

export default function ImpactStrip() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <Box ref={ref} sx={{ background: '#fff', borderTop: '1px solid rgba(0,0,0,0.07)', borderBottom: '1px solid rgba(0,0,0,0.07)', py: 4, px: { xs: 2, md: 4 } }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', display: 'grid', gridTemplateColumns: { xs: 'repeat(3,1fr)', md: 'repeat(5,1fr)' }, gap: 3 }}>
        {impacts.map((item, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.08, duration: 0.5 }} style={{ textAlign: 'center' }}>
            <Typography sx={{ fontFamily: '"Syne", sans-serif', fontWeight: 800, fontSize: { xs: '1.5rem', md: '1.9rem' }, color: item.color, lineHeight: 1, mb: 0.4 }}>
              {item.value}
            </Typography>
            <Typography sx={{ fontSize: '0.72rem', color: 'text.secondary' }}>{item.label}</Typography>
          </motion.div>
        ))}
      </Box>
    </Box>
  );
}
