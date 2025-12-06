"use client"

import { AuthApi } from "@/data/auth-api"
import { SessionManager } from "@/data/session"
import { required, useValidation } from "@/hooks/validation"
import { Button, TextField } from "@mui/material"
import { useRouter } from "next/navigation"
import React, { useState } from "react"
import { toast } from "react-toastify"

export default function Login() {
    const router = useRouter()
    
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    
    const [validation, validate] = useValidation({
        username: { state: username, validators: [required()] },
        password: { state: password, validators: [required()] },
    })
    
    async function login() {
        if (!validate()) return
        
        const res = await AuthApi.login(username, password)
        
        if (res.success) {
            SessionManager.login(res.data.token)
            router.replace("/admin")
        }
        else {
            console.log(res.message)
            toast.error(res.message)
        }
    }
    
    return <div className="flex flex-col h-full justify-center relative overflow-hidden">
        <img
            src="images/background.jpeg"
            className="absolute w-full h-full blur-lg scale-105"
        />
        
        <div className="flex flex-col px-6 lg:px-8 py-12 relative min-w-[400px] bg-white/80 self-center rounded">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm flex flex-col items-center">
                <img
                    src="images/logo.png"
                    className="w-12"
                />
                
                <h3 className="mt-3">Admin Company Profile</h3>
                
                <h2 className="text-center text-2xl/9 font-bold tracking-tight text-gray-900 mt-4">LOGIN</h2>
            </div>

            <div className="sm:mx-auto sm:w-full sm:max-w-sm mt-6">
                <form action="#" method="POST" className="flex flex-col w-full gap-4" onSubmit={e => e.preventDefault()}>
                    
                    <TextField
                        className="w-full"
                        label="Username"
                        value={username}
                        onInput={(x: React.ChangeEvent<HTMLInputElement>) => setUsername(x.target.value)}
                        error={validation.username.hasError}
                        helperText={validation.username.error}
                    />
                    
                    <TextField
                        className="w-full"
                        label="Password"
                        type="password"
                        value={password}
                        onInput={(x: React.ChangeEvent<HTMLInputElement>) => setPassword(x.target.value)}
                        error={validation.password.hasError}
                        helperText={validation.password.error}
                    />
                    
                    <Button
                        className="w-full"
                        variant="contained"
                        type="submit"
                        size="large"
                        onClick={login}
                    >Masuk</Button>
                </form>
            </div>
            
            <div className="flex flex-col mt-6 text-xs">
                <span>Default user</span>
                <span>Username : admin</span>
                <span>Password : 123456</span>
            </div>
        </div>
    </div>

}