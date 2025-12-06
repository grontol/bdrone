"use client";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { MainContainer } from "@/components/MainContainer";
import { MyTable } from "@/components/MyTable";
import { ProjectApi } from "@/data/project-api";
import { ProjectData } from "@/types";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Button, IconButton } from "@mui/material";
import { InputProject } from "@/app/admin/project/InputProject";
import { imageUrl } from "@/data/api";

export default function Project() {
    const [items, setItems] = useState<ProjectData[]>([])
    const [inputOpen, setInputOpen] = useState(false)
    const [editData, setEditData] = useState<ProjectData | null>(null)
    
    async function getItems() {
        const res = await ProjectApi.getAll()
        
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
    
    function edit(r: ProjectData) {
        setInputOpen(true)
        setEditData(r)
    }
    
    async function remove(r: ProjectData) {
        if (confirm("Yakin ingin menghapus data?")) {
            const res = await ProjectApi.delete(r._id)
            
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
            title="Project"
            subtitle="List Data Project"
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
            <MyTable<ProjectData>
                items={items}
                colDefs={[
                    { title: "Nama", render: r => r.name },
                    { title: "Deskripsi", render: r => (
                        <p
                            className="text-ellipsis line-clamp-3"
                            dangerouslySetInnerHTML={{ __html: r.description }}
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
        
        <InputProject
            open={inputOpen}
            data={editData}
            onClose={() => setInputOpen(false)}
            onRefresh={getItems}
        />
    </>
}