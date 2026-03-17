import React from 'react';
import { Box, Typography, Paper, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const cards = [
  { icon: '🧑‍💻', title: 'Developer Foundation', text: '4 years building payments, microservices, and distributed systems at scale. I validate specs in code.' },
  { icon: '🎯', title: 'Outcome-Obsessed', text: "Every feature is a hypothesis. I measure, iterate, kill what doesn't work. 500%+ growth is a repeatable process." },
  { icon: '🤖', title: 'AI-Native Builder', text: 'Shipped LLM-powered case summaries in production. AI in PRDs and code — not just talking points.' },
  { icon: '🏦', title: 'Domain Depth', text: 'Enterprise B2B SaaS, fraud detection, AML, fintech, mobility. Deep enough to talk to regulators and engineers alike.' },
];

const testimonials = [
  { text: '"Rare technical depth for a PM — bridges engineering and business with real precision."', author: 'Colleague, Clari5' },
  { text: '"Diagnosed the core problem through data before proposing a single solution. That\'s unusual."', author: 'Lead, Chalo Mobility' },
];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <Box id="about" ref={ref} sx={{ background: '#f0f4f1', py: { xs: 8, md: 12 }, px: { xs: 2, md: 4 } }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <Typography sx={{ fontSize: '0.72rem', color: '#0d9488', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, mb: 0.75 }}>Who I Am</Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.8rem', md: '2.4rem' }, letterSpacing: '-0.02em', mb: 5, color: 'text.primary' }}>
            Developer DNA,<br />Product Mindset
          </Typography>
        </motion.div>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 4, md: 7 }, alignItems: 'start' }}>
          <motion.div initial={{ opacity: 0, x: -24 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.1, duration: 0.6 }}>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, fontSize: '1rem', mb: 2 }}>
              I started as a{' '}
              <Box component="span" sx={{ px: 0.7, py: 0.1, background: 'rgba(13,148,136,0.1)', color: '#0d9488', borderRadius: 0.75, fontWeight: 500 }}>Software Developer</Box>
              {' '}at Chalo Mobility — building a payment backend handling{' '}
              <Box component="strong" sx={{ color: 'text.primary', fontWeight: 600 }}>1M+ transactions at 1k QPS</Box>, microservices on Kafka, and distributed systems that actually scale.
            </Typography>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, fontSize: '1rem', mb: 2 }}>
              That foundation means I can read a PR, spot a bad architecture decision, and prototype in code. Most PMs talk to engineers. I <Box component="strong" sx={{ color: 'text.primary', fontWeight: 600 }}>think</Box> like one.
            </Typography>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, fontSize: '1rem', mb: 3 }}>
              Now at <Box component="strong" sx={{ color: 'text.primary', fontWeight: 600 }}>Clari5 (CustomerXPs), a Perfios Company</Box>, I lead an enterprise fraud detection & AML platform used by banks across India and abroad.
            </Typography>
            <Stack spacing={1.5}>
              {testimonials.map((t, i) => (
                <Box key={i} sx={{ pl: 2, borderLeft: '2.5px solid #0d9488', background: 'rgba(13,148,136,0.04)', borderRadius: '0 8px 8px 0', py: 1.5, pr: 1.5 }}>
                  <Typography sx={{ fontStyle: 'italic', color: 'text.secondary', fontSize: '0.88rem', lineHeight: 1.7, mb: 0.5 }}>{t.text}</Typography>
                  <Typography sx={{ fontSize: '0.7rem', color: '#0d9488', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>— {t.author}</Typography>
                </Box>
              ))}
            </Stack>
          </motion.div>

          <Stack spacing={1.25}>
            {cards.map((card, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 24 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.15 + i * 0.09, duration: 0.5 }}>
                <Paper elevation={0} sx={{ p: 2.25, cursor: 'default', transition: 'all 0.25s', '&:hover': { boxShadow: '0 6px 24px rgba(0,0,0,0.1)', transform: 'translateX(5px)' } }}>
                  <Typography sx={{ fontSize: '1.25rem', mb: 0.5 }}>{card.icon}</Typography>
                  <Typography sx={{ fontFamily: '"Syne", sans-serif', fontWeight: 600, fontSize: '0.95rem', mb: 0.4, color: 'text.primary' }}>{card.title}</Typography>
                  <Typography sx={{ color: 'text.secondary', fontSize: '0.85rem', lineHeight: 1.65 }}>{card.text}</Typography>
                </Paper>
              </motion.div>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
