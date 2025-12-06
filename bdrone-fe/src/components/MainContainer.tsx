import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export function MainContainer(props: {
    title?: string
    subtitle?: string
    children?: ReactNode
    className?: string
    
    topRightSlot?: ReactNode
}) {
    return <div className={twMerge("flex flex-col bg-white p-8 rounded-2xl shadow-lg", props.className)}>
        <div className="flex items-start">
            <div className="flex flex-col flex-1">
                {props.title && (
                    <h2 className="text-2xl font-black">{props.title}</h2>
                )}
                
                {props.subtitle && (
                    <h3 className="text-lg text-gray-500">{props.subtitle}</h3>
                )}
            </div>
            
            {props.topRightSlot}
        </div>
        
        {props.children}
    </div>
}