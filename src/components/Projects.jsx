import React from 'react';
import { Box, Typography, Chip, Stack, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const projects = [
  { title: 'Clari5: Multi-Tenant Fraud Platform', sub: 'Clari5 (CustomerXPs) · Mar 2023–Present', tags: ['Enterprise SaaS', 'Fraud Detection', 'Multi-Tenant'], problem: 'Custom-built delivery model blocked scale — each new bank required months of bespoke dev work.', solution: 'Transformed the entire platform architecture to support configurable, multi-tenant deployments. Led end-to-end product strategy, enabling banks to self-configure rule sets without engineering involvement.', impact: '500%+ growth in annual bank sign-ups · Foreign market entry · 60% faster investigations', featured: true },
  { title: 'NCRP Cybercrime Automation', sub: 'National Cybercrime Reporting Portal', tags: ['Automation', 'Gov. Integration', 'Cybercrime'], problem: 'Manual complaint ingestion caused 90%+ delays in debit freezes, letting funds move.', solution: 'Automated end-to-end: real-time complaint ingestion from I4C, automated debit freeze triggers, and lien management without human intervention.', impact: '90%+ reduction in cybercrime complaint response time', featured: false },
  { title: 'Fraud Rule Simulation Platform', sub: 'Risk & Compliance · Clari5', tags: ['Rule Engine', 'Simulation', 'False Positive ↓'], problem: 'Banks deploying fraud detection rules blind — no way to test against real data before going live.', solution: 'Built a simulation sandbox where banks test every rule against full historical transaction datasets and tune thresholds before deployment.', impact: '~75% reduction in rule evaluation cycles · Lower false positive rates', featured: false },
  { title: 'AI-Powered Fraud Investigation', sub: 'LLM Integration · Case Management', tags: ['LLM', 'AI', 'Case Management'], problem: 'Fraud analysts spending 60%+ of time on manual data aggregation and report writing.', solution: 'Case management platform with LLM-generated summaries, real-time entity actions, queue prioritization, and automated SAR generation.', impact: '60% reduction in investigation time · Automated SAR generation', featured: false },
  { title: 'Student Pass Conversion Recovery', sub: 'Chalo Mobility · APM Role', tags: ['User Research', 'Onboarding', 'Fintech'], problem: '20% drop in Student Pass conversion — root cause unknown.', solution: 'Deep data analysis + user interviews revealed friction in verification flow. Redesigned onboarding with clearer status states and retry logic.', impact: 'Reversed 20% conversion drop · Improved activation funnel', featured: false },
  { title: 'Payment Backend at 1k QPS', sub: 'Chalo Mobility · SDE · 2019–22', tags: ['Backend', 'Payments', 'Kafka'], problem: "Existing system couldn't handle transaction volume with required ACID guarantees.", solution: 'Designed write-scalable data store with fault tolerance and high availability. Migrated monolith to Kafka-based microservices.', impact: '1M+ daily transactions at 1k QPS · Zero data loss · Distributed Kafka backbone', featured: false },
];

function ProjectCard({ project, i, inView }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.07, duration: 0.5 }} style={{ gridColumn: project.featured ? 'span 2' : 'span 1' }}>
      <Paper elevation={0} sx={{
        p: 2.75, height: '100%', cursor: 'default',
        background: project.featured ? 'linear-gradient(135deg, rgba(13,148,136,0.04), rgba(124,58,237,0.03))' : '#fff',
        border: project.featured ? '1px solid rgba(13,148,136,0.18)' : '1px solid rgba(0,0,0,0.07)',
        position: 'relative', overflow: 'hidden',
        transition: 'all 0.3s ease',
        '&::before': { content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: 2.5, background: 'linear-gradient(90deg, #0d9488, #7c3aed)', opacity: 0, transition: 'opacity 0.3s' },
        '&:hover': { boxShadow: '0 12px 36px rgba(0,0,0,0.1)', transform: 'translateY(-4px)', borderColor: 'rgba(13,148,136,0.2)' },
        '&:hover::before': { opacity: 1 },
      }}>
        <Stack direction="row" spacing={0.6} flexWrap="wrap" useFlexGap sx={{ mb: 1.5 }}>
          {project.tags.map(t => (
            <Chip key={t} label={t} size="small" sx={{ background: 'rgba(13,148,136,0.08)', color: '#0f766e', border: '1px solid rgba(13,148,136,0.15)', fontSize: '0.65rem', height: 22 }} />
          ))}
        </Stack>
        <Typography sx={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: '1.05rem', mb: 0.35, color: 'text.primary', letterSpacing: '-0.01em' }}>{project.title}</Typography>
        <Typography sx={{ fontSize: '0.72rem', color: '#0d9488', fontWeight: 500, mb: 1, letterSpacing: '0.01em' }}>{project.sub}</Typography>
        <Typography sx={{ fontSize: '0.8rem', color: '#94a3b8', fontStyle: 'italic', mb: 0.75, lineHeight: 1.6 }}>Problem: {project.problem}</Typography>
        <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary', lineHeight: 1.7, mb: 1.5 }}>{project.solution}</Typography>
        <Box sx={{ p: 1.25, borderRadius: 1.5, background: 'rgba(13,148,136,0.07)', border: '1px solid rgba(13,148,136,0.15)', fontSize: '0.72rem', color: '#0f766e', fontWeight: 500, lineHeight: 1.6 }}>
          ↗ {project.impact}
        </Box>
      </Paper>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  return (
    <Box id="projects" ref={ref} sx={{ background: '#f0f4f1', py: { xs: 8, md: 12 }, px: { xs: 2, md: 4 } }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <Typography sx={{ fontSize: '0.72rem', color: '#0d9488', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, mb: 0.75 }}>Case Studies</Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.8rem', md: '2.4rem' }, letterSpacing: '-0.02em', mb: 4.5, color: 'text.primary' }}>
            Products I've<br />Shipped
          </Typography>
        </motion.div>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 2.25 }}>
          {projects.map((p, i) => <ProjectCard key={i} project={p} i={i} inView={inView} />)}
        </Box>
      </Box>
    </Box>
  );
}
