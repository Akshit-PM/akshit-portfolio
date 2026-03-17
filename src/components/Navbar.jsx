import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Box, Button, Typography, useScrollTrigger } from '@mui/material';
import { motion } from 'framer-motion';

const navItems = ['About', 'Experience', 'Projects', 'Skills', 'Contact'];

export default function Navbar() {
  const [active, setActive] = useState('');
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 60 });

  useEffect(() => {
    const onScroll = () => {
      const sections = navItems.map(n => document.getElementById(n.toLowerCase()));
      sections.forEach(s => {
        if (s && window.scrollY >= s.offsetTop - 120) setActive(s.id);
      });
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: scrolled ? 'rgba(240,244,241,0.92)' : 'rgba(240,244,241,0.7)',
        backdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.07)' : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <Toolbar sx={{ maxWidth: 1200, mx: 'auto', width: '100%', px: { xs: 2, md: 4 }, py: 0.75 }}>
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <Typography
            component="a" href="#hero"
            sx={{
              fontFamily: '"Syne", sans-serif', fontWeight: 800,
              fontSize: '1.1rem', letterSpacing: '-0.02em',
              color: 'text.primary', textDecoration: 'none', mr: 4,
              '& span': { color: 'primary.main' },
            }}
          >
            Akshit<span>.</span>
          </Typography>
        </motion.div>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, flex: 1 }}>
          {navItems.slice(0, -1).map((item, i) => (
            <motion.div key={item} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i, duration: 0.4 }}>
              <Button
                href={`#${item.toLowerCase()}`}
                sx={{
                  fontSize: '0.88rem', fontWeight: 400,
                  color: active === item.toLowerCase() ? 'primary.main' : 'text.secondary',
                  position: 'relative',
                  '&::after': {
                    content: '""', position: 'absolute', bottom: 4, left: '50%',
                    transform: active === item.toLowerCase() ? 'translateX(-50%) scaleX(1)' : 'translateX(-50%) scaleX(0)',
                    width: '60%', height: '1.5px', background: '#0d9488', transition: 'transform 0.2s',
                  },
                  '&:hover': { color: 'primary.main', background: 'transparent' },
                  '&:hover::after': { transform: 'translateX(-50%) scaleX(1)' },
                }}
              >
                {item}
              </Button>
            </motion.div>
          ))}
        </Box>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
          <Button
            href="#contact"
            variant="contained"
            size="small"
            sx={{ px: 2.5, py: 0.9, fontSize: '0.85rem', fontWeight: 500 }}
          >
            Hire Me →
          </Button>
        </motion.div>
      </Toolbar>
    </AppBar>
  );
}
