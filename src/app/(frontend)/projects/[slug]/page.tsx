import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import RichText from '@/components/RichText'

import { Media } from '@/components/Media'
import { Button } from '@/components/ui/button'
import { generateMeta } from '@/utilities/generateMeta'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'

import {
  getLabel,
  getColor,
  projectTypeOptions,
  techStackOptions,
} from '@/collections/Projects/options'

import Link from 'next/link'
import { CaretLeftIcon, GithubLogoIcon, ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const projects = await payload.find({
    collection: 'projects',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = projects.docs.map(({ slug }) => {
    return { slug }
  })

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Project({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const url = '/projects/' + decodedSlug
  const project = await queryProjectBySlug({ slug: decodedSlug })

  if (!project) return <PayloadRedirects url={url} />

  return (
    <article className="pt-16 pb-16">
      <PageClient />

      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <div className="container">
        <Link
          href="/projects"
          aria-label="Back to projects"
          className="flex justify-center items-center size-12 rounded-full bg-primary text-primary-foreground hover:opacity-80"
        >
          <CaretLeftIcon weight="bold" />
        </Link>
        <header className="grid md:grid-cols-2 gap-12 mt-8">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              {project.projectType?.map((type) => getLabel(projectTypeOptions, type)).join(' · ')}
            </p>

            <h1 className="text-4xl md:text-6xl tracking-tight leading-none font-bold mt-2 mb-6">
              {project.title}
            </h1>
            <ul className="flex mt-4 flex-wrap gap-1.5">
              {project.techStack?.map((tech) => {
                const color = getColor(techStackOptions, tech)
                return (
                  <li
                    key={tech}
                    className="rounded-full border border-border px-3 py-1 text-sm"
                    style={{
                      color: `color-mix(in oklch, ${color} 35%, white)`,
                      textShadow: `0 0 2px ${color}, 0 0 10px ${color}`,
                      boxShadow: `0 0 8px color-mix(in oklch, ${color} 50%, transparent), inset 0 0 6px  color-mix(in oklch, ${color} 50%, transparent)`,
                      borderColor: '#fff',
                      backgroundColor: `color-mix(in oklch, ${color} 4%, transparent)`,
                    }}
                  >
                    {getLabel(techStackOptions, tech)}
                  </li>
                )
              })}
            </ul>
            <div className="flex gap-3 my-10">
              {project.demoUrl && (
                <Button
                  asChild
                  size="lg"
                  className="rounded-none uppercase tracking-wider font-semibold transition-transform shadow-[4px_4px_0_0_var(--muted)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                >
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                    Live Demo <ArrowUpRightIcon weight="bold" />
                  </a>
                </Button>
              )}
              {project.githubRepo && (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-none uppercase tracking-wider font-semibold transition-transform hover:translate-x-1 hover:translate-y-1 hover:shadow-none shadow-[4px_4px_0_0_var(--muted)]"
                >
                  <a href={project.githubRepo} target="_blank" rel="noopener noreferrer">
                    Github Repo <GithubLogoIcon weight="bold" />
                  </a>
                </Button>
              )}
            </div>
          </div>
          <div className="mt-10 space-y-8">
            {project.projectIntro?.split('\n\n').map((paragraph, i) => (
              <p key={i} className="text-md">
                {paragraph}
              </p>
            ))}
          </div>
        </header>
        <Media resource={project.heroMedia} />

        <RichText data={project.mainText} enableGutter={false} />

        {project.gallery?.map(
          (item) => typeof item === 'object' && <Media key={item.id} resource={item} />,
        )}

        {project.reflectionText && <RichText data={project.reflectionText} enableGutter={false} />}
      </div>
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const project = await queryProjectBySlug({ slug: decodedSlug })

  return generateMeta({ doc: project })
}

const queryProjectBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'projects',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
