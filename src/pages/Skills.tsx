import { Container, Grid, Group, Text, Badge, Box, Stack } from '@mantine/core'
import { motion } from 'framer-motion'
import { FiCode, FiDatabase, FiCpu } from 'react-icons/fi'

const MotionBox = motion(Box)
const MotionBadge = motion(Badge)

const skillGroups = [
  {
    icon: FiCode,
    label: 'Languages',
    color: 'cyan',
    items: ['C', 'C++', 'Java', 'C#', 'Python', 'Visual Basic', 'SQL'],
  },
  {
    icon: FiDatabase,
    label: 'Databases',
    color: 'violet',
    items: ['SQL Server', 'MongoDB', 'Entity Framework'],
  },
  {
    icon: FiCpu,
    label: 'Tools & OS',
    color: 'teal',
    items: ['Windows OS', 'Mac OS', 'Linux', 'Web TMA', 'MS Office'],
  },
]

const colorMap: Record<string, { icon: string; badge: string; border: string }> = {
  cyan:   { icon: '#06b6d4', badge: 'rgba(6,182,212,0.08)',   border: 'rgba(6,182,212,0.2)' },
  violet: { icon: '#8b5cf6', badge: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.2)' },
  teal:   { icon: '#14b8a6', badge: 'rgba(20,184,166,0.08)', border: 'rgba(20,184,166,0.2)' },
}

export default function Skills() {
  return (
    <Box
      id="skills"
      py={112}
      px="md"
      style={{ background: '#050a0f', position: 'relative' }}
    >
      {/* Top border line */}
      <Box
        style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 1,
          background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.05), transparent)',
        }}
      />

      <Container size="lg">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Stack align="center" gap={8} mb={64}>
            <Text
              size="xs"
              style={{
                fontFamily: "'DM Mono', monospace",
                letterSpacing: '0.4em',
                textTransform: 'uppercase',
                color: '#22d3ee',
              }}
            >
              02 / Skills
            </Text>
            <Text
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: 'clamp(36px, 6vw, 56px)',
                fontWeight: 900,
                color: '#fff',
                lineHeight: 1.1,
              }}
            >
              Technical Stack
            </Text>
          </Stack>
        </motion.div>

        {/* Cards */}
        <Grid gutter="md">
          {skillGroups.map(({ icon: Icon, label, color, items }, gi) => {
            const c = colorMap[color]
            return (
              <Grid.Col key={label} span={{ base: 12, md: 4 }}>
                <MotionBox
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: