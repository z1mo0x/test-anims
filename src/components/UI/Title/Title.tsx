"use client"

import { siteConfig } from "@/config/site_config"
import { usePathname } from "next/navigation"
import styles from './Title.module.scss'

export default function Title() {

    const pathame = usePathname()

    const currentLink = siteConfig.navItems.find((item) => item.link === pathame)

    const pageTitle = currentLink ? currentLink.label : siteConfig.title;


    return (
        <div className={styles.title}>
            <h1>{pageTitle}</h1>
        </div>
    )
}
