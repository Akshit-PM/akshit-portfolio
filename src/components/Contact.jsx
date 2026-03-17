import React, { useState } from 'react';
import { Box, Typography, Paper, TextField, Button, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const links = [
  { icon: '✉', label: 'Email', value: 'akshitbhawnani@gmail.com', href: 'mailto:akshitbhawnani@gmail.com' },
  { icon: 'in', label: 'LinkedIn', value: 'linkedin.com/in/akshit-bhawnani', href: 'https://linkedin.com/in/akshit-bhawnani' },
  { icon: '📱', label: 'Phone', value: '+91 96360 62422', href: 'tel:+919636062422' },
];

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [sent, setSent] = useState(false);

  return (
    <Box id="contact" ref={ref} sx={{ background: '#f0f4f1', py: { xs: 8, md: 12 }, px: { xs: 2, md: 4 } }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <Typography sx={{ fontSize: '0.72rem', color: '#0d9488', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, mb: 0.75 }}>Let's Talk</Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.8rem', md: '2.4rem' }, letterSpacing: '-0.02em', mb: 5, color: 'text.primary' }}>
            Open to the<br />Right Opportunity
          </Typography>
        </motion.div>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 4, md: 7 } }}>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.1, duration: 0.6 }}>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, fontSize: '1rem', mb: 3.5 }}>
              I'm looking for a <Box component="strong" sx={{ color: 'text.primary', fontWeight: 600 }}>Senior PM or Lead PM role</Box> where I can combine technical depth with product strategy. Particularly interested in B2B SaaS, fintech, AI/ML products, and anywhere the engineering layer matters.
              <br /><br />
              If you're building something ambitious — let's talk.
            </Typography>
            <Stack spacing={1.25}>
              {links.map((l, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -14 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}>
                  <Box component="a" href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 1.75, background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 2, textDecoration: 'none', color: 'text.primary', boxShadow: '0 1px 4px rgba(0,0,0,0.05)', transition: 'all 0.2s', '&:hover': { borderColor: '#0d9488', boxShadow: '0 4px 16px rgba(13,148,136,0.12)', transform: 'translateX(5px)' } }}>
                    <Box sx={{ width: 38, height: 38, background: 'rgba(13,148,136,0.1)', borderRadius: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 700, color: '#0d9488', flexShrink: 0 }}>{l.icon}</Box>
                    <Box>
                      <Typography sx={{ fontSize: '0.62rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 500 }}>{l.label}</Typography>
                      <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary' }}>{l.value}</Typography>
                    </Box>
                  </Box>
                </motion.div>
              ))}
            </Stack>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.15, duration: 0.6 }}>
            <Paper elevation={0} sx={{ p: 3 }}>
              <Stack spacing={2}>
                <TextField label="Name" variant="outlined" fullWidth size="small" />
                <TextField label="Email" variant="outlined" fullWidth size="small" />
                <TextField label="Company / Role" variant="outlined" fullWidth size="small" />
                <TextField label="Message" variant="outlined" fullWidth multiline rows={4} placeholder="Tell me about the opportunity..." />
                <Button variant="contained" onClick={() => setSent(true)} sx={{ py: 1.3, fontSize: '0.9rem', fontWeight: 500, background: sent ? '#10b981' : '#0d9488', '&:hover': { background: sent ? '#10b981' : '#0f766e', transform: 'translateY(-2px)', boxShadow: '0 6px 20px rgba(13,148,136,0.3)' }, transition: 'all 0.2s' }}>
                  {sent ? '✓ Message Sent!' : '→ Send Message'}
                </Button>
              </Stack>
            </Paper>
          </motion.div>
        </Box>
      </Box>
    </Box>
  );
}
