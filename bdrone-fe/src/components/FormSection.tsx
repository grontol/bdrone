import type { ReactNode } from "react"

type Props = {
    label: string
    children?: ReactNode
}

export function FormSection(props: Props) {
    return <div className="flex flex-col bg-white py-4 px-4 rounded-xl shadow-lg">
        <span className="mb-3 font-bold">{props.label}</span>
        
        {props.children}
    </div>
}