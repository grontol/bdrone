"use client";

import { imageUrl } from "@/data/api";
import { ChangeEvent, useState } from "react";

let counter = 0

export function ImageInput(props: {
    initial?: string
    onSet?: (value: string) => void
}) {
    const id = `img-${counter++}`
    
    const [src, setSrc] = useState(props.initial ? imageUrl(props.initial) : "/images/placeholder.png")
    
    function changeHandler(e: ChangeEvent<HTMLInputElement>) {
        const files = e.currentTarget.files
        if (files && files.length > 0) {
            const file = files[0]
            const url = URL.createObjectURL(file)
            setSrc(url)
            
            const reader = new FileReader()
            
            reader.onload = e => {
                props.onSet?.(e.target?.result as string)
            }
            
            reader.readAsDataURL(file)
        }
    }
    
    return <div>
        <label htmlFor={id}>
            <img
                src={src}
                className="w-48 h-48 rounded object-cover cursor-pointer"
            />
        </label>
        <input
            type="file"
            accept="image/jpeg, image/png"
            className="hidden"
            id={id}
            onChange={changeHandler}
        />
    </div>
}