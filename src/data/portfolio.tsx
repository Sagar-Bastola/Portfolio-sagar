export interface Project {
  title: string
  period: string
  status: 'Active' | 'Complete' | 'Archived'
  description: string
  tags: string[]
  github: string
  live?: string
}

export interface Experience {
  role: string
  org: string
  period: string
  type: string
  bullets: string[]
}

export const experiences: Experience[] = [
  {
    role: 'Data Analyst',
    org: 'Southeastern Physical Plant Service',
    period: 'May – Aug 2024',
    type: 'Internship',
    bullets: [
      'Utilized Web TMA and Excel to manage and analyze work orders across facility operations.',
      'Generated detailed analytical reports for facility maintenance teams, improving decision-making.',
      'Collaborated with cross-functional teams to identify process improvements and streamline workflows.',
    ],
  },
  {
    role: 'Math Tutor',
    org: 'SLU Mathematics Department',
    period: 'Jan 2024 – Present',
    type: 'Part-time',
    bullets: [
      'Delivered personalized tutoring to groups of 50+ students in algebra, calculus, and advanced mathematics.',
      'Served as an embedded tutor providing real-time in-class academic support.',
    ],
  },
]

export const projects: Project[] = [
  {
    title: 'Fitness & Health Tracker',
    period: 'Jan 2025 – Present',
    status: 'Active',
    description:
      'A full-stack application to track daily user health routines. Interactive website with a robust database backend; UI designed in Visual Basic for improved user experience.',
    tags: ['C#', 'HTML', 'CSS', 'JavaScript', 'Visual Basic', 'SQL'],
    github: 'https://github.com/Sagarbastola',
  },
]

export const honors = [
  { label: "President's List", detail: '4 Semesters', emoji: '⭐' },
  { label: 'Honors Scholarship', detail: '4 Semesters', emoji: '🏆' },
]

export const memberships = [
  { name: 'Association for Computing Machinery', abbr: 'ACM' },
  { name: 'Nepalese Student Association at Southeastern', abbr: 'NSAS' },
  { name: 'International Student Union', abbr: 'ISU' },
]