import Link from 'next/link'

import type { Project } from '@/payload-types'
import { Media } from '@/components/Media'
import { TechPill } from '@/components/TechPill'
import { Button } from '@/components/ui/button'
import { getLabel, projectTypeOptions } from '@/collections/Projects/options'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr'

type Props = {
  project: Pick<
    Project,
    | 'title'
    | 'slug'
    | 'projectIntro'
    | 'projectType'
    | 'techStack'
    | 'heroMedia'
    | 'thumbnail'
    | 'demoUrl'
  >
}

export const ProjectCard = ({ project }: Props) => {
  const href = `/projects/${project.slug}`

  return (
    <article className="group flex flex-col overflow-hidden h-full rounded-lg border border-border bg-card shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={href}>
        <Media
          resource={project.thumbnail || project.heroMedia}
          imgClassName="aspect-square w-full object-cover"
        />
      </Link>

      <div className="flex flex-col flex-1 p-5">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          {project.projectType?.map((type) => getLabel(projectTypeOptions, type)).join(' · ')}
        </p>

        <h2 className="mt-1 text-xl font-bold leading-tight">
          <Link href={href}>{project.title}</Link>
        </h2>

        <p className="text-sm mt-2 text-foreground line-clamp-3">{project.projectIntro}</p>

        <ul className="flex mt-4 flex-wrap gap-1.5">
          {project.techStack?.map((tech) => (
            <TechPill key={tech} tech={tech} size="sm" />
          ))}
        </ul>

        <div className="mt-auto flex gap-6 pt-4">
          <Button asChild size="sm" shape="square">
            <Link href={href}>Read more</Link>
          </Button>
          {project.demoUrl && (
            <Button asChild variant="outline" size="sm" shape="square">
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                Live demo <ArrowUpRightIcon weight="bold" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </article>
  )
}
