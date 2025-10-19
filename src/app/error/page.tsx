"use client"

import { useSearchParams } from "next/navigation";

const ErrorPage = () => {
    const searchParams = useSearchParams()
    const message = searchParams.get("message") || "Неизвестная ошибка"

    return (
        <div>
            <p>{message}</p>
        </div>
    );
}

export default ErrorPage;