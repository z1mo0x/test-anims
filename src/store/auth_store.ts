import { PayloadAction, configureStore, createSlice } from "@reduxjs/toolkit";
import { Session } from "next-auth";


type SessionStatus = "authenticated" | "unauthenticated" | "loading";

interface AuthState {
    isAuth: boolean;
    status: SessionStatus;
    session: Session | null;
}

interface SerializableSession {
    user?: {
        email?: string | null;
    };
    expires: string;
}

function serializeSession(session: Session | null): SerializableSession | null {
    if (!session) return null;
    return {
        user: {
            email: session.user?.email ?? null,
        },
        expires: session.expires,
    };
}

const initialState: AuthState = {
    isAuth: false,
    status: "loading",
    session: null,
}

interface AuthAction {
    status: SessionStatus;
    session: SerializableSession | null;
}

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setAuthState: (state: AuthState, action: PayloadAction<AuthAction>) => {
            const { status, session } = action.payload;
            state.isAuth = status === "authenticated";
            state.status = status;
            state.session = serializeSession(session);
        },
        signOut: (state: AuthState) => {
            state.isAuth = false;
            state.status = 'unauthenticated';
            state.session = null;
        }
    }
})

export const { setAuthState, signOut } = authSlice.actions;

export const authStore = () => {
    return configureStore({
        reducer: authSlice.reducer
    })
}

export type AuthStore = ReturnType<typeof authStore>
export type AuthDispatch = AuthStore['dispatch'];
