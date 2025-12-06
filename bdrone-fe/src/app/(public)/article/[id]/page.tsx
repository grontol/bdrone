"use client";

import { imageUrl } from "@/data/api";
import { ArticleApi } from "@/data/article-api";
import { ArticleData } from "@/types";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Article() {
    const { id } = useParams()
    const [data, setData] = useState<ArticleData | null>(null)
    
    useEffect(() => {
        ArticleApi.getById(id as string)
            .then(r => {
                if (r.success) {
                    setData(r.data)
                }
                else {
                    toast.error(r.message)
                }
            })
    }, [])
    
    return data && <div className="flex flex-col">
        {data.image && (
            <img
                src={imageUrl(data.image)}
                className="aspect-4/1 object-cover"
            />
        )}
        
        <div className="flex flex-col p-6">
            <h2 className="text-3xl font-bold">{data.title}</h2>
            
            <p className="mt-4" dangerouslySetInnerHTML={{ __html: data.content }}></p>
        </div>
    </div>
}