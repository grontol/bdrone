import CloseIcon from "@mui/icons-material/Close"
import { Dialog, IconButton } from "@mui/material"
import type { ReactNode } from "react"
import { twMerge } from "tailwind-merge"

type Props = {
    open: boolean
    title?: string
    subtitle?: string
    onClose?: () => void
    
    children?: ReactNode
    action?: ReactNode
    
    contentClass?: string
}

export function FullPagePopup(props: Props) {
    return <Dialog
        fullScreen
        open={props.open}
        onClose={props.onClose}
        classes={{
            paper: "bg-linear-to-br from-gray-100 to-indigo-300/30 overflow-hidden"
        }}
        disableEnforceFocus={true}
        closeAfterTransition={false}
    >
        <div className="flex items-start bg-white p-4 mb-4 shadow bg-linear-to-br from-gray-100 to-indigo-300/30">
            <div className="flex flex-col flex-1">
                {props.title && (
                    <h2 className="text-xl font-black">{props.title}</h2>
                )}
                
                {props.subtitle && (
                    <h3 className="text-sm text-gray-500">{props.subtitle}</h3>
                )}
            </div>
            
            <IconButton onClick={props.onClose}><CloseIcon/></IconButton>
        </div>

        <div className={twMerge("flex-1 overflow-auto p-6", props.contentClass)}>
            {props.children}
        </div>
        
        {props.action && (
            <div className="flex justify-end p-4 bg-linear-to-br from-gray-100 to-blue-300/40 border-t border-gray-300">{props.action}</div>
        )}
    </Dialog>
}