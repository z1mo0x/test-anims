"use server"

import { signIn } from "@/auth/auth";

export default async function sighInWithCredentials(email: string, password: string) {
    try {

        const info = await signIn("credentials", {
            email,
            password,
            redirect: false,
        })

        console.log(info);


        return { success: true, result: info }

    }

    catch (error) {
        console.error(error)
        return { success: false }
    }
}