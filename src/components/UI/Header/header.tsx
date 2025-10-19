"use client"

import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Button } from "@heroui/react";
import Link from "next/link";
import styles from './header.module.scss'
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site_config";
import RegistrationModal from "../Modals/registration_modal";
import LoginModal from "../Modals/login_modal";
import { useState } from "react";
import { signOutFunc } from "@/actions/signOut";
import { useDispatch, useSelector } from "react-redux";
import { AuthDispatch, signOut } from "@/store/auth_store";
import { RootState } from "@/store/app_store";

export const Logo = () => {
    return (
        <svg fill="none" height="36" viewBox="0 0 32 32" width="36">
            <path
                clipRule="evenodd"
                d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
                fill="currentColor"
                fillRule="evenodd"
            />
        </svg>
    );
};

export default function Header() {

    const pathname = usePathname();
    const dispatch = useDispatch<AuthDispatch>();
    const session = useSelector((state: RootState) => state.auth.session)
    const status = useSelector((state: RootState) => state.auth.status)
    const isAuth = useSelector((state: RootState) => state.auth.isAuth);


    const [isRegistationOpen, setIsRegistationOpen] = useState(false)
    const [isLoginOpen, setIsLoginOpen] = useState(false)

    const handleSignOut = async () => {
        try {
            await signOutFunc();
            dispatch(signOut())
        }
        catch (e) {
            console.log(e);
        }
    }

    const getNavItems = () => {
        return (
            siteConfig.navItems.filter((link) => {
                if (link.link === "/ingredients") {
                    return isAuth
                }
                return true
            }).map((item) => {
                const isActive = pathname === item.link;
                return (
                    <NavbarItem key={item.link} className={`${styles.nav__item} ${isActive ? `${styles.active}` : ''}`}>
                        <Link color="foreground" href={item.link} >
                            {item.label}
                        </Link>
                    </NavbarItem>
                )
            })
        )

    }

    return (
        <Navbar>
            <NavbarBrand>
                <Link href="/" className={styles.logo}>
                    <Logo />
                    <p className="font-bold text-inherit">{siteConfig.title}</p>
                </Link>
            </NavbarBrand>

            <NavbarContent className="hidden sm:flex gap-4" justify="center">
                {getNavItems()}
            </NavbarContent>

            <NavbarContent justify="end">
                {status === 'loading'
                    ? <p>Загрузка...</p>

                    : !isAuth
                        ?
                        <>
                            <NavbarItem className="hidden lg:flex">
                                <Button as={Link} color="primary" href="#" variant="light" onPress={() => setIsLoginOpen(true)}>
                                    Логин
                                </Button>
                            </NavbarItem>
                            <NavbarItem>
                                <Button as={Link} color="primary" href="#" variant="flat" onPress={() => setIsRegistationOpen(true)}>
                                    Регистрация
                                </Button>
                            </NavbarItem>
                        </>
                        :
                        <NavbarItem className="hidden lg:flex items-center gap-1">
                            <p>Привет, {session?.user?.email}</p>
                            <Button as={Link} color="primary" href="#" variant="light" onPress={handleSignOut}>
                                Выйти
                            </Button>
                        </NavbarItem>
                }
            </NavbarContent>

            <RegistrationModal isOpen={isRegistationOpen} onClose={() => setIsRegistationOpen(false)} />
            <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
        </Navbar >
    );
}
