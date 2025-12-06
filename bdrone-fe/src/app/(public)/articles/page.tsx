"use client";

import { imageUrl } from "@/data/api";
import { ArticleApi } from "@/data/article-api";
import { ArticleData } from "@/types";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Articles() {
    const [articles, setArticles] = useState<ArticleData[]>([])
    
    async function getProjects() {
        const res = await ArticleApi.getAll()
        
        if (res.success) {
            setArticles(res.data)
        }
        else {
            toast.error(res.message)
        }
    }
    
    useEffect(() => {
        getProjects()
    }, [])
    
    return <div className="flex flex-col p-8">
        <h3 className="text-3xl font-semibold mb-10">Artikel</h3>
        <div className="grid md:grid-cols-3 gap-8">
            {articles.map(p => (
                <Link href={`/article/${p._id}`} key={p._id}>
                    <div className="rounded-2xl bg-white shadow-lg hover:scale-105 cursor-pointer transition-transform overflow-hidden">
                        {p.image && (
                            <img
                                src={imageUrl(p.image)}
                                className="aspect-2/1 object-cover w-full rounded-t-2xl"
                            />
                        )}
                        
                        <div className="flex flex-col p-4">
                            <h4 className="text-xl font-semibold mb-2">{p.title}</h4>
                            <p className="text-gray-600 text-sm text-ellipsis line-clamp-3" dangerouslySetInnerHTML={{ __html: p.content }}></p>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    </div>
}