"use client"

import { WithAuth } from "@/components/WithAuth";
import { SessionManager } from "@/data/session";
import DownIcon from "@mui/icons-material/ArrowDropDown";
import ProjectIcon from "@mui/icons-material/ViewKanban";
import ArticleIcon from "@mui/icons-material/Article";
import ProfileIcon from "@mui/icons-material/AccountCircle";
import HomeIcon from "@mui/icons-material/Home";
import LogoutIcon from "@mui/icons-material/Logout";
import { Divider, ListItemIcon, Menu, MenuItem } from "@mui/material";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { twMerge } from "tailwind-merge";

const DRAWER_WIDTH = 260

export function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const router = useRouter()
    
    useEffect(() => {
        if (!SessionManager.isLogin()) {
            router.push("/login")
        }
    }, [])
    
    const [popupAnchorEl, setPopupAnchorEl] = useState<HTMLElement | null>(null)
    const popupOpen = Boolean(popupAnchorEl)
    
    function handleMenuClick(e: React.MouseEvent<HTMLButtonElement>) {
        setPopupAnchorEl(e.currentTarget)
    }
    
    function handlePopupClose() {
        setPopupAnchorEl(null)
    }
    
    function logout() {
        handlePopupClose()
        
        if (confirm("Yakin ingin keluar?")) {
            SessionManager.logout()
            router.replace("/login")
        }
    }
    
    return <div className="flex h-full overflow-hidden">
        <div
            className="flex flex-col bg-white"
            style={{ width: `${DRAWER_WIDTH}px` }}
        >
            <div className="flex items-center px-4 py-8 gap-3">
                <img
                    src="/images/logo.png"
                    className="w-12"
                    alt="logo"
                />
                
                <div className="flex flex-col">
                    <span className="text-sm">Admin</span>
                    <span className="text-sm font-bold">Company Profile</span>
                </div>
            </div>
            
            <Divider/>
            
            <nav className="p-2">
                <LinkItem to="/admin" text="Home" icon={<HomeIcon/>}/>
                <LinkItem to="/admin/project" text="Project" icon={<ProjectIcon/>}/>
                <LinkItem to="/admin/article" text="Artikel" icon={<ArticleIcon/>}/>
                <LinkItem to="/admin/profile" text="Profile" icon={<ProfileIcon/>}/>
            </nav>
            
        </div>
        
        <div
            className="flex flex-col bg-linear-to-br from-gray-100 to-indigo-300/30 flex-1"
            style={{ marginLeft: `${0}px` }}
        >
            <div className="flex bg-white shadow-sm">
                <div className="flex-1"/>
                
                <button
                    className="flex items-center gap-2 cursor-pointer hover:bg-black/10 py-2 px-3 transition-colors"
                    onClick={handleMenuClick}
                >
                    <img
                        src="/images/user.gif"
                        className="rounded-full w-10"
                        alt="user"
                    />
                    <DownIcon/>
                </button>
            </div>
            
            <div className="flex flex-col flex-1 overflow-auto">
                {children}
            </div>
        </div>
        
        <Menu
            id="basic-menu"
            anchorEl={popupAnchorEl}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            open={popupOpen}
            onClose={handlePopupClose}
            slotProps={{
                list: {
                    'aria-labelledby': 'basic-button',
                },
            }}
        >
            <MenuItem onClick={logout}>
                <ListItemIcon>
                    <LogoutIcon/>
                </ListItemIcon>
                <span>Logout</span>
            </MenuItem>
        </Menu>
    </div>
}

function LinkItem(props: { to: string, text: string, icon: ReactNode }) {
    const pathName = usePathname()
    const isActive = pathName === props.to
    
    return <Link href={props.to}>
        <div
            className={twMerge(
                "flex items-center hover:bg-black/10 active:bg-black/15 transition-colors my-2 py-2 px-4 gap-3 text-gray-800 rounded-lg",
                isActive && "bg-blue-700/10 hover:bg-blue-700/15 active:bg-blue-700/20",
            )}
        >
            <span className="text-gray-500">{props.icon}</span>
            <span>{props.text}</span>
        </div>
    </Link>
}

export default WithAuth(AdminLayout)