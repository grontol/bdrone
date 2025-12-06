"use client";

import { MainContainer } from "@/components/MainContainer";
import { AuthApi } from "@/data/auth-api";
import { mustBeSameAs, password as passwordValidator, useValidation } from "@/hooks/validation";
import { Button, TextField } from "@mui/material";
import { useState } from "react";
import { toast } from "react-toastify";

export default function Profile() {
    const [password, setPassword] = useState("")
    const [passwordConfirm, setPasswordConfirm] = useState("")
    
    const [isLoading, setIsLoading] = useState(false)
    
    const [validation, validate, reset] = useValidation({
        password: { state: password, validators: [passwordValidator()] },
        passwordConfirm: { state: passwordConfirm, validators: [mustBeSameAs(password, "Harus sama dengan password")] },
    })
    
    async function save() {
        if (!validate()) return
        
        const res = await AuthApi.resetPassword(password)
        
        if (res.success) {
            toast.success("Sukses reset password")
        }
        else {
            toast.error(res.message)
        }
    }
    
    return <MainContainer
        title="Profile"
        subtitle="Reset Password"
        className="m-6"
    >
        <div className="flex flex-col gap-4 mt-4">
            <label className="-mb-3">Password</label>
            <TextField
                required={true}
                value={password}
                type="password"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                error={validation.password.hasError}
                helperText={validation.password.error}
            />
            
            <label className="-mb-3">Konfirmasi Password</label>
            <TextField
                required={true}
                value={passwordConfirm}
                type="password"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPasswordConfirm(e.target.value)}
                error={validation.passwordConfirm.hasError}
                helperText={validation.passwordConfirm.error}
            />
            
            <Button
                disabled={isLoading}
                variant="contained"
                className="self-end"
                onClick={save}
            >Simpan</Button>
        </div>
    </MainContainer>
}