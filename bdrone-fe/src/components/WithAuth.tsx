"use client";

import { useEffect, useState } from "react";
import { redirect } from "next/navigation";
import { SessionManager } from "@/data/session";

export const WithAuth = (WrappedComponent: any) => {
    return function WithAuth(props: any) {
        const [isLogin, setIsLogin] = useState(false)
        
        useEffect(() => {
            if (!SessionManager.isLogin()) {
                redirect("/login");
            }
            else {
                setIsLogin(true)
            }
        }, []);

        if (!isLogin) {
            return null;
        }
        
        return <WrappedComponent {...props} />;
    };
};