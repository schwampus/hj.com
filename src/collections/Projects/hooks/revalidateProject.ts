import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath } from 'next/cache'

import type { Project } from '../../../payload-types'

const revalidateProjectPaths = (slug: string | null | undefined) => {
  if (slug) revalidatePath(`/projects/${slug}`)
  revalidatePath('/projects')
  revalidatePath('/')
}

export const revalidateProject: CollectionAfterChangeHook<Project> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (context.disableRevalidate) return doc

  if (doc._status === 'published') {
    payload.logger.info(`Revalidating project at path: /projects/${doc.slug}`)
    revalidateProjectPaths(doc.slug)
  }

  // Unpublished, or slug changed: clear the old URL too
  if (
    previousDoc?._status === 'published' &&
    (doc._status !== 'published' || previousDoc.slug !== doc.slug)
  ) {
    revalidateProjectPaths(previousDoc.slug)
  }

  return doc
}

export const revalidateProjectDelete: CollectionAfterDeleteHook<Project> = ({
  doc,
  req: { context },
}) => {
  if (!context.disableRevalidate) revalidateProjectPaths(doc?.slug)

  return doc
}
