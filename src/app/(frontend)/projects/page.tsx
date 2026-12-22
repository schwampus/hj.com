import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { SITE_NAME } from '@/utilities/siteConfig'
import { ProjectCard } from '@/components/ProjectCard'

export default async function ProjectsPage() {
  const payload = await getPayload({ config: configPromise })

  const projects = await payload.find({
    collection: 'projects',
    depth: 1,
    limit: 100,
    overrideAccess: false,
    sort: '-publishedAt',
    select: {
      title: true,
      slug: true,
      projectIntro: true,
      projectType: true,
      techStack: true,
      heroMedia: true,
      thumbnail: true,
      demoUrl: true,
    },
  })

  return (
    <div className="container pt-24 pb-24">
      <h1 className="text-4xl font-bold mb-8">My Different Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.docs.map((project, index) => (
          <div
            key={project.id}
            className="animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out fill-mode-both motion-reduce:animate-none"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </div>
  )
}

export const metadata = {
  title: `${SITE_NAME} - Projects `,
}
