import Link from 'next/link'
import React from 'react'

type Props = {
    text: string,
    href: string
    [x: string]: any
}

export default function LinkButton({ text, href="#", ...props }: Props) {
    return (
        <Link
            href={href}
            className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            {...props}
        >
            {text}
        </Link>
    )
}