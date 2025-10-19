"use client"

import { fetchIngredients } from "@/store/actions/fetchIngredients";
import { AppDispatch, RootState } from "@/store/app_store";
import { setAuthState } from "@/store/auth_store";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

interface IProps {
    children: React.ReactNode;
}

const AppLoader = ({ children }: IProps) => {
    const { data: session, status } = useSession();
    const dispatch = useDispatch<AppDispatch>();
    const isAuth = useSelector((state: RootState) => state.auth.isAuth)

    useEffect(() => {
        dispatch(setAuthState({ session, status }));
    }, [dispatch, session, status])

    useEffect(() => {
        if (isAuth) {
            dispatch(fetchIngredients())
        }
    }, [isAuth])


    return <>{children}</>
}

export default AppLoader;