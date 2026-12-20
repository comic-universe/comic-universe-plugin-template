import { notFound } from 'next/navigation'

/** Any other path under a language is a 404 with the site's look. */
export default function Missing() {
  notFound()
}
