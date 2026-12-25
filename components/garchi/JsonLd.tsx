import React from 'react'

type Props = {
    jsonLd?: string
}

export default function JsonLd({jsonLd}: Props) {

  if(!jsonLd) return <></>

  // Escape "<" so the content can't close the script tag.
  const safeJsonLd = jsonLd.replace(/</g, '\\u003c')

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd }} />
  )
}