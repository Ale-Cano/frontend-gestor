import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

type AuthCtxType = { token: string | null; login: (t: string)=>void; logout: ()=>void }
const AuthCtx = createContext<AuthCtxType>({ token: null, login: ()=>{}, logout: ()=>{} })

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("token"))

  useEffect(() => {
    if (token) localStorage.setItem("token", token)
    else localStorage.removeItem("token")
  }, [token])

  const login  = (t: string) => setToken(t)
  const logout = () => setToken(null)

  return <AuthCtx.Provider value={{ token, login, logout }}>{children}</AuthCtx.Provider>
}

export const useAuthContext = () => useContext(AuthCtx)
