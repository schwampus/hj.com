import { getColor, getLabel, techStackOptions } from '@/collections/Projects/options'
import { cn } from '@/utilities/ui'

const sizeClasses = {
  sm: 'px-2.5 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
}

type Props = {
  tech: string
  size?: keyof typeof sizeClasses
}

export const TechPill = ({ tech, size = 'md' }: Props) => {
  const color = getColor(techStackOptions, tech)
  const glow = `color-mix(in oklch, ${color} 50%, transparent)`

  return (
    <li
      className={cn('rounded-full border', sizeClasses[size])}
      style={{
        color: `color-mix(in oklch, ${color} 35%, white)`,
        textShadow: `0 0 2px ${color}, 0 0 10px ${color}`,
        boxShadow: `0 0 8px ${glow}, inset 0 0 6px ${glow}`,
        borderColor: '#fff',
        backgroundColor: `color-mix(in oklch, ${color} 4%, transparent)`,
      }}
    >
      {getLabel(techStackOptions, tech)}
    </li>
  )
}
