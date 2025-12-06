"use client";

import { imageUrl } from "@/data/api";
import { ArticleApi } from "@/data/article-api";
import { ProjectApi } from "@/data/project-api";
import { ArticleData, ProjectData } from "@/types"
import Link from "next/link";
import { useEffect, useState } from "react"
import { toast } from "react-toastify";

export default function Home() {
    const [projects, setProjects] = useState<ProjectData[]>([])
    const [articles, setArticles] = useState<ArticleData[]>([])
    
    async function getProjects() {
        const res = await ProjectApi.getAll()
        
        if (res.success) {
            setProjects(res.data.slice(0, 3))
        }
        else {
            toast.error(res.message)
        }
    }
    
    async function getArticles() {
        const res = await ArticleApi.getAll()
        
        if (res.success) {
            setArticles(res.data.slice(0, 3))
        }
        else {
            toast.error(res.message)
        }
    }
    
    useEffect(() => {
        getProjects()
        getArticles()
    }, [])
    
    return <div className="w-full bg-gray-100 text-gray-800">
        <section className="px-6 py-24 text-center">
            <h2 className="text-4xl font-bold mb-4">Kami Membangun Solusi Digital</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
            Kami adalah sebuah tim kecil yang berkomitmen untuk mentransformasi produk digital menjadi sesuatu yang punya jiwa dan makna terhadap kehidupan manusia
            </p>
        </section>

        <section id="about" className="px-6 py-20 bg-white">
            <h3 className="text-3xl font-semibold mb-6">Tentang Kami</h3>
            <p className="max-w-3xl text-gray-700">
            Kami adalah sebuah tim kecil yang berkomitmen untuk mentransformasi produk digital menjadi sesuatu yang punya jiwa dan makna terhadap kehidupan manusia
            </p>
        </section>
        
        <section id="projects" className="px-6 py-20 bg-gray-100">
            <h3 className="text-3xl font-semibold mb-10">Proyek Kami</h3>
            <div className="grid md:grid-cols-3 gap-8">
                {projects.map(p => (
                    <Link href={`/project/${p._id}`} key={p._id}>
                        <div className="rounded-2xl bg-white shadow-lg hover:scale-105 cursor-pointer transition-transform overflow-hidden">
                            {p.image && (
                                <img
                                    src={imageUrl(p.image)}
                                    className="aspect-2/1 object-cover w-full rounded-t-2xl"
                                />
                            )}
                            
                            <div className="flex flex-col p-4">
                                <h4 className="text-xl font-semibold mb-2">{p.name}</h4>
                                <p className="text-gray-600 text-sm text-ellipsis line-clamp-3" dangerouslySetInnerHTML={{ __html: p.description }}></p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
        
        <section id="articles" className="px-6 py-10 bg-gray-100">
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
        </section>

        <section id="contact" className="px-6 py-10 bg-white">
            <h3 className="text-3xl font-semibold mb-6">Kontak</h3>
            <p className="text-gray-700 max-w-xl">
                Email: <span className="font-medium">admin@grtlab.com</span>
            </p>
        </section>
    </div>
}
