import React from 'react';
import { Box, Typography, Chip, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const experiences = [
  {
    role: 'Product Manager',
    company: 'Clari5 (CustomerXPs), a Perfios Company',
    domain: 'Enterprise fraud detection & AML platform',
    period: 'Mar 2023 – Present', location: 'Bangalore', current: true, dotColor: '#0d9488',
    bullets: [
      'Drove 500%+ growth in annual bank sign-ups and foreign market entry by transforming a custom-built delivery model into a configurable, multi-tenant enterprise fraud management platform.',
      'Reduced cybercrime complaint response time by 90%+ by automating the end-to-end National Cybercrime Reporting Portal workflow — real-time complaint ingestion from I4C, automated debit freeze and lien management.',
      'Reduced fraud rule evaluation cycles by ~75% and significantly lowered false positive rates by building a simulation platform where banks test every detection rule against historical data before going live.',
      'Reduced fraud investigation time by 60% by building a case management platform with LLM-generated case summaries, real-time entity actions, queue prioritization, and automated SAR generation.',
    ],
  },
  {
    role: 'Associate Product Manager',
    company: 'Chalo Mobility',
    domain: "India's leading bus tracking & ticketing app",
    period: 'Jan 2022 – Feb 2023', location: 'Mumbai', current: false, dotColor: '#7c3aed',
    bullets: [
      'Reversed a 20% drop in Student Pass conversion by diagnosing root cause through data analysis and user interviews, then redefining the onboarding flow.',
      'Eliminated ~12 hours of issue resolution time per incident by shipping a custom ops APK with real-time statistics, route recommendations, and path tracking.',
      'Stopped 93% of identified pilferage by detecting fraud patterns through data analysis, defining SOPs, and setting up automated alerts for real-time flagging.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Chalo Mobility',
    domain: "India's leading bus tracking & ticketing app",
    period: 'Jan 2019 – Jan 2022', location: 'Mumbai', current: false, dotColor: '#94a3b8',
    bullets: [
      'Built a payment backend handling 1M+ transactions at 1k QPS, designing a write-scalable data store with fault tolerance, high availability, and strict transaction consistency.',
      'Broke a large monolith into microservices by implementing a distributed messaging system using a Kafka cluster, scaling communication across internal and external systems.',
    ],
  },
];

function ExpItem({ exp, i }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.12, duration: 0.5 }}>
      <Box sx={{ position: 'relative', pl: 4, pb: 4 }}>
        <Box sx={{ position: 'absolute', left: -5, top: 5, width: 10, height: 10, borderRadius: '50%', background: exp.dotColor, boxShadow: `0 0 0 3px ${exp.dotColor}22, 0 0 0 6px ${exp.dotColor}0a` }} />
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 0.5 }}>
          <Box>
            <Typography variant="h5" sx={{ fontSize: '1.1rem', letterSpacing: '-0.01em', color: 'text.primary' }}>{exp.role}</Typography>
            <Typography sx={{ fontSize: '0.82rem', color: '#0d9488', fontWeight: 500, mt: 0.2 }}>
              {exp.company} <Box component="span" sx={{ color: 'text.secondary', fontWeight: 400 }}>· {exp.domain}</Box>
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary', mt: 0.25 }}>{exp.period}</Typography>
          </Box>
          <Stack direction="row" spacing={0.75} sx={{ flexShrink: 0 }}>
            {exp.current && <Chip label="Current" size="small" sx={{ background: 'rgba(13,148,136,0.1)', color: '#0d9488', border: '1px solid rgba(13,148,136,0.2)', fontSize: '0.62rem', height: 22 }} />}
            <Chip label={exp.location} size="small" sx={{ background: 'rgba(0,0,0,0.05)', color: 'text.secondary', border: '1px solid rgba(0,0,0,0.1)', fontSize: '0.62rem', height: 22 }} />
          </Stack>
        </Box>
        <Box component="ul" sx={{ mt: 1.5, pl: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 0.8 }}>
          {exp.bullets.map((b, bi) => (
            <Box component="li" key={bi} sx={{ display: 'flex', gap: 1.25, color: 'text.secondary', fontSize: '0.9rem', lineHeight: 1.7 }}>
              <Box component="span" sx={{ color: '#0d9488', flexShrink: 0, mt: 0.05, fontWeight: 600 }}>·</Box>
              <Box>{b}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </motion.div>
  );
}

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  return (
    <Box id="experience" sx={{ background: '#fff', py: { xs: 8, md: 12 }, px: { xs: 2, md: 4 } }}>
      <Box ref={ref} sx={{ maxWidth: 1200, mx: 'auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <Typography sx={{ fontSize: '0.72rem', color: '#0d9488', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, mb: 0.75 }}>Career</Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.8rem', md: '2.4rem' }, letterSpacing: '-0.02em', mb: 5, color: 'text.primary' }}>
            Where I've<br />Made Impact
          </Typography>
        </motion.div>
        <Box sx={{
          position: 'relative', pl: 2,
          '&::before': { content: '""', position: 'absolute', left: 0, top: 0, bottom: 0, width: '1px', background: 'linear-gradient(to bottom, #0d9488, #7c3aed, rgba(148,163,184,0.3))' },
        }}>
          {experiences.map((exp, i) => <ExpItem key={i} exp={exp} i={i} />)}
        </Box>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5, duration: 0.5 }}>
          <Box sx={{ pl: 4, position: 'relative', '&::before': { content: '""', position: 'absolute', left: -5, top: 5, width: 10, height: 10, borderRadius: '50%', background: '#fbbf24' } }}>
            <Typography sx={{ fontSize: '1rem', fontFamily: '"Syne", sans-serif', fontWeight: 600, color: 'text.primary' }}>B.Tech, Computer Science</Typography>
            <Typography sx={{ fontSize: '0.82rem', color: 'text.secondary', mt: 0.25 }}>LNM Institute of Information Technology, Jaipur · 2015–2019</Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: 'wrap' }} useFlexGap>
              {['Agile Fundamentals (Scrum & Kanban)', 'Product Management for AI & Data Science'].map(c => (
                <Chip key={c} label={c} size="small" sx={{ background: 'rgba(0,0,0,0.04)', color: 'text.secondary', border: '1px solid rgba(0,0,0,0.1)', fontSize: '0.68rem', height: 24 }} />
              ))}
            </Stack>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
}
