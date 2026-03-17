import React from 'react';
import { Box, Typography, Chip, Stack, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const skillGroups = [
  { label: 'Product', skills: [{ name: 'Product Roadmap & Strategy', h: 'teal' }, { name: '0→1 Product Building', h: 'teal' }, { name: 'User Research' }, { name: 'Feature Prioritization' }, { name: 'GTM Planning' }, { name: 'Market & Competitor Research' }, { name: 'Stakeholder Management' }] },
  { label: 'AI & Data', skills: [{ name: 'AI/ML Product Development', h: 'purple' }, { name: 'LLM Integration', h: 'purple' }, { name: 'KPI Frameworks' }] },
  { label: 'Domain', skills: [{ name: 'Enterprise B2B SaaS', h: 'green' }, { name: 'Fraud Detection & AML', h: 'green' }, { name: 'Banking / Fintech' }, { name: 'Cybersecurity' }, { name: 'Mobility' }] },
  { label: 'Methodologies', skills: [{ name: 'Agile / Scrum' }, { name: 'Kanban' }, { name: 'SDLC' }, { name: 'A/B Testing' }] },
];

const techBars = [
  { name: 'Python / SQL', level: 0.92, label: 'Expert' },
  { name: 'System Architecture', level: 0.90, label: 'Expert' },
  { name: 'REST APIs / Microservices', level: 0.88, label: 'Advanced' },
  { name: 'Kafka / Distributed Systems', level: 0.85, label: 'Advanced' },
  { name: 'AWS / Cloud', level: 0.82, label: 'Advanced' },
  { name: 'LLM Integration', level: 0.78, label: 'Proficient' },
  { name: 'CI/CD Pipelines', level: 0.74, label: 'Proficient' },
];

function chipSx(h) {
  if (h === 'teal') return { background: 'rgba(13,148,136,0.1)', color: '#0d9488', border: '1px solid rgba(13,148,136,0.2)' };
  if (h === 'purple') return { background: 'rgba(124,58,237,0.08)', color: '#7c3aed', border: '1px solid rgba(124,58,237,0.2)' };
  if (h === 'green') return { background: 'rgba(15,118,110,0.08)', color: '#0f766e', border: '1px solid rgba(15,118,110,0.2)' };
  return { background: 'rgba(0,0,0,0.04)', color: 'text.secondary', border: '1px solid rgba(0,0,0,0.1)', '&:hover': { borderColor: '#0d9488', color: '#0d9488', background: 'rgba(13,148,136,0.06)', transform: 'translateY(-2px)' } };
}

function TechBar({ bar, i, animate }) {
  return (
    <Box sx={{ mb: 1.75 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.6 }}>
        <Typography sx={{ fontSize: '0.82rem', color: 'text.secondary' }}>{bar.name}</Typography>
        <Typography sx={{ fontSize: '0.72rem', color: '#94a3b8' }}>{bar.label}</Typography>
      </Box>
      <Box sx={{ height: 5, background: 'rgba(0,0,0,0.07)', borderRadius: 100, overflow: 'hidden' }}>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={animate ? { scaleX: bar.level } : { scaleX: 0 }}
          transition={{ delay: 0.2 + i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ height: '100%', background: 'linear-gradient(90deg, #0d9488, #7c3aed)', borderRadius: 100, transformOrigin: 'left' }}
        />
      </Box>
    </Box>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <Box id="skills" ref={ref} sx={{ background: '#fff', py: { xs: 8, md: 12 }, px: { xs: 2, md: 4 } }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <Typography sx={{ fontSize: '0.72rem', color: '#0d9488', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, mb: 0.75 }}>Toolkit</Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.8rem', md: '2.4rem' }, letterSpacing: '-0.02em', mb: 5, color: 'text.primary' }}>
            What I Bring<br />to the Table
          </Typography>
        </motion.div>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 4, md: 7 } }}>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.1, duration: 0.6 }}>
            {skillGroups.map((g, gi) => (
              <Box key={gi} sx={{ mb: 3 }}>
                <Typography sx={{ fontSize: '0.65rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500, mb: 1.25, pb: 0.75, borderBottom: '1px solid rgba(0,0,0,0.08)' }}>{g.label}</Typography>
                <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                  {g.skills.map(s => (
                    <Chip key={s.name} label={s.name} size="small" sx={{ height: 28, borderRadius: '100px', fontSize: '0.8rem', cursor: 'default', transition: 'all 0.2s', ...chipSx(s.h) }} />
                  ))}
                </Stack>
              </Box>
            ))}
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.15, duration: 0.6 }}>
            <Typography sx={{ fontSize: '0.65rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500, mb: 2, pb: 0.75, borderBottom: '1px solid rgba(0,0,0,0.08)' }}>Technical Depth</Typography>
            {techBars.map((bar, i) => <TechBar key={i} bar={bar} i={i} animate={inView} />)}
            <Paper elevation={0} sx={{ p: 2, mt: 3, background: 'rgba(13,148,136,0.04)', border: '1px solid rgba(13,148,136,0.12)' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                <Typography sx={{ fontSize: '1.1rem' }}>🎓</Typography>
                <Typography sx={{ fontFamily: '"Syne", sans-serif', fontWeight: 600, fontSize: '0.95rem', color: 'text.primary' }}>B.Tech, Computer Science</Typography>
              </Box>
              <Typography sx={{ fontSize: '0.78rem', color: 'text.secondary' }}>LNM Institute of Information Technology, Jaipur · 2015–2019</Typography>
            </Paper>
          </motion.div>
        </Box>
      </Box>
    </Box>
  );
}
