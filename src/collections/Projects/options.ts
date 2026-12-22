export const projectTypeOptions = [
  { label: 'Web App', value: 'web-app' },
  { label: 'Website', value: 'website' },
  { label: 'Mobile App', value: 'mobile-app' },
  { label: 'School Project', value: 'school' },
  { label: 'Hobby Project', value: 'hobby' },
  { label: 'Client Work', value: 'client-work' },
  { label: 'Video Production', value: 'video-production' },
  { label: 'Freelance', value: 'freelance' },
]

export const techStackOptions = [
  { label: 'React', value: 'react', color: '#61DAFB' },
  { label: 'HTML', value: 'html', color: '#E34F26' },
  { label: 'CSS', value: 'css', color: '#663399' },
  { label: 'Tailwind', value: 'tailwind', color: '#06B6D4' },
  { label: 'Payload CMS', value: 'payload', color: '#fff' },
  { label: 'JavaScript', value: 'javascript', color: '#F7DF1E' },
  { label: 'TypeScript', value: 'typescript', color: '#3178C6' },
  { label: 'MongoDB', value: 'mongodb', color: '#47A248' },
  { label: 'MYSQL', value: 'mysql', color: '#F29111' },
  { label: 'Postgres', value: 'postgres', color: '#4169E1' },
  { label: 'Docker', value: 'docker', color: '#2496ED' },
  { label: 'Svelte', value: 'svelte', color: '#FF3E00' },
  { label: 'Vue', value: 'vue', color: '#4FC08D' },
  { label: 'Vite', value: 'vite', color: '#BD34FE' },
  { label: 'React Native', value: 'react-native', color: '#61DAFB' },
  { label: 'Editing', value: 'editing', color: '#9999FF' },
  { label: 'Filming', value: 'filming', color: '#cf0024' },
  { label: 'Drone Flying', value: 'drone-flying', color: '#07c072' },
  { label: 'Team Management', value: 'team-management', color: '#e61cb8' },
]

export const getLabel = (options: { label: string; value: string }[], value: string) =>
  options.find((option) => option.value === value)?.label ?? value

export const getColor = (options: { value: string; color: string }[], value: string) =>
  options.find((option) => option.value === value)?.color ?? '#888888'
