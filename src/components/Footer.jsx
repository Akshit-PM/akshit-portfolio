import React from 'react';
import { Box, Typography, Stack } from '@mui/material';

export default function Footer() {
  return (
    <Box component="footer" sx={{ py: 2.5, px: { xs: 2, md: 4 }, background: '#fff', borderTop: '1px solid rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5 }}>
      <Typography sx={{ fontSize: '0.78rem', color: 'text.secondary' }}>
        © 2025 <Box component="span" sx={{ color: '#0d9488', fontWeight: 600 }}>Akshit Bhawnani</Box> · Built for impact in enterprise product.
      </Typography>
      <Stack direction="row" spacing={2.5}>
        {['About', 'Experience', 'Projects', 'Contact'].map(item => (
          <Typography key={item} component="a" href={`#${item.toLowerCase()}`} sx={{ fontSize: '0.78rem', color: 'text.secondary', textDecoration: 'none', '&:hover': { color: '#0d9488' }, transition: 'color 0.2s' }}>
            {item}
          </Typography>
        ))}
      </Stack>
    </Box>
  );
}
