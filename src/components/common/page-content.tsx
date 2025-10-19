"use client"

import { siteConfig } from "@/config/site_config";
import DOMPurify from "isomorphic-dompurify";
import { usePathname } from "next/navigation"
import parse from 'html-react-parser'

type Props = {}

export default function PageContent({ }: Props) {

    const pathname = usePathname();
    const pageContent = siteConfig.pagesContent[pathname as keyof typeof siteConfig.pagesContent]

    if (!pageContent) {
        return <div>Страница не найдена!</div>
    }

    const cleanHTML = DOMPurify.sanitize(pageContent.content)

    return (
        <div>{parse(cleanHTML)}</div>
    )
}