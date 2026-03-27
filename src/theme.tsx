import { createTheme } from '@mantine/core'
import type { MantineColorsTuple } from '@mantine/core'

const amber: MantineColorsTuple = [
  '#fdf3ea', '#f8e4ce', '#f0c89e', '#e8aa6b', '#e0903f',
  '#c8621a', '#b35516', '#9b4812', '#82390d', '#6a2c08',
]

export const theme = createTheme({
  fontFamily: "'Sora', sans-serif",
  fontFamilyMonospace: "'IBM Plex Mono', monospace",
  headings: {
    fontFamily: "'Playfair Display', serif",
  },
  primaryColor: 'amber',
  colors: { amber },
  defaultRadius: 0,
})