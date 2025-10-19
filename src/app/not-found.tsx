"use client"

import { Button } from "@heroui/button";
import Link from "next/link";

const NotFoundPage = () => {
    return (
        <div>
            <h1>404</h1>
            <h2>Страница не найдена</h2>
            <Button as={Link} href="/">Вернуться на главную</Button>
        </div>
    );
}

export default NotFoundPage;