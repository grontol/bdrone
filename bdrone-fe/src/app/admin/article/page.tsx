"use client";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { MainContainer } from "@/components/MainContainer";
import { MyTable } from "@/components/MyTable";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Button, IconButton } from "@mui/material";
import { InputProject } from "@/app/admin/project/InputProject";
import { ArticleData } from "@/types";
import { ArticleApi } from "@/data/article-api";
import { InputArticle } from "@/app/admin/article/InputArticle";
import { imageUrl } from "@/data/api";

export default function Project() {
    const [items, setItems] = useState<ArticleData[]>([])
    const [inputOpen, setInputOpen] = useState(false)
    const [editData, setEditData] = useState<ArticleData | null>(null)
    
    async function getItems() {
        const res = await ArticleApi.getAll()
        
        if (res.success) {
            setItems(res.data)
        }
        else {
            toast.error(res.message)
        }
    }
    
    function add() {
        setInputOpen(true)
        setEditData(null)
    }
    
    function edit(r: ArticleData) {
        setInputOpen(true)
        setEditData(r)
    }
    
    async function remove(r: ArticleData) {
        if (confirm("Yakin ingin menghapus data?")) {
            const res = await ArticleApi.delete(r._id)
            
            if (res.success) {
                toast.success("Sukses hapus data")
                getItems()
            }
            else {
                toast.error(res.message)
            }
        }
    }
    
    useEffect(() => {
        getItems()
    }, [])
    
    return <>
        <MainContainer
            title="Artikel"
            subtitle="List Data Artikel"
            className="m-6"
            topRightSlot={
                <Button
                    variant="contained"
                    onClick={add}
                >
                    <AddIcon className="mr-2"/> Tambah
                </Button>
            }
        >
            <MyTable<ArticleData>
                items={items}
                colDefs={[
                    { title: "Title", render: r => r.title },
                    { title: "Konten", render: r => (
                        <p
                            className="text-ellipsis line-clamp-3"
                            dangerouslySetInnerHTML={{ __html: r.content }}
                        />
                    )},
                    { title: "Gambar", render: r => r.image && (
                        <a href={imageUrl(r.image)} target="_blank">
                            <img
                                src={imageUrl(r.image)}
                                className="w-40 aspect-square object-cover"
                            />
                        </a>
                    ) },
                    { title: "Aksi", render: r => <>
                        <div className="flex gap-1 justify-center">
                            <IconButton
                                size="small"
                                color="error"
                                onClick={() => remove(r)}
                            ><DeleteIcon/></IconButton>
                            
                            <IconButton
                                size="small"
                                color="primary"
                                onClick={() => edit(r)}
                            ><EditIcon/></IconButton>
                        </div>
                    </> }
                ]}
            />
        </MainContainer>
        
        <InputArticle
            open={inputOpen}
            data={editData}
            onClose={() => setInputOpen(false)}
            onRefresh={getItems}
        />
    </>
}