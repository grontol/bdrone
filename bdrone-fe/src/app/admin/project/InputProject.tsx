import { FormSection } from "@/components/FormSection";
import { FullPagePopup } from "@/components/FullPagePopup";
import { ImageInput } from "@/components/ImageInput";
import { ProjectApi } from "@/data/project-api";
import { required, useValidation } from "@/hooks/validation";
import { ProjectData } from "@/types";
import { Button, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import Editor from "react-simple-wysiwyg";
import { toast } from "react-toastify";

type Props = {
    open: boolean
    data: ProjectData | null
    onClose?: () => void
    onRefresh?: () => void
}

export function InputProject(props: Props) {
    const [name, setName] = useState(props.data?.name ?? "")
    const [description, setDescription] = useState(props.data?.description ?? "")
    const [image, setImage] = useState(props.data?.image ?? "")
    const [imageBase64, setImageBase64] = useState("")
    
    const [isLoading, setIsLoading] = useState(false)
    
    const [validation, validate, reset] = useValidation({
        name: { state: name, validators: [required()] },
        description: { state: description, validators: [required()] },
    })
    
    useEffect(() => {
        if (props.open) {
            setName(props.data?.name ?? "")
            setDescription(props.data?.description ?? "")
            setImage(props.data?.image ?? "")
            setImageBase64("")
        }
        
        reset()
      // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [props.open, props.data])
    
    async function save() {        
        if (!validate()) return
        
        setIsLoading(true)
        const res = props.data?._id ? await ProjectApi.update(props.data._id, {
            name,
            description,
            image: imageBase64,
        }) : await ProjectApi.insert({
            name,
            description,
            image: imageBase64,
        })
        setIsLoading(false)
        
        if (res.success) {
            toast.success("Sukses input data")
            props.onRefresh?.()
            props.onClose?.()
        }
        else {
            toast.error(res.message)
        }
    }
    
    return <FullPagePopup
        title="Project"
        subtitle="Input Data Project"
        open={props.open}
        onClose={props.onClose}
        contentClass="flex flex-col gap-4"
        action={<div className="flex gap-2">
            <Button disabled={isLoading} variant="contained" color="warning" onClick={props.onClose}>Batal</Button>
            <Button disabled={isLoading} variant="contained" onClick={save}>Simpan</Button>
        </div>}
    >
        <div className="flex flex-col gap-4">
            <label className="-mb-3">Nama</label>
            <TextField
                required={true}
                value={name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                error={validation.name.hasError}
                helperText={validation.name.error}
            />
                        
            <label className="-mb-3">Gambar</label>
            <ImageInput
                initial={image}
                onSet={x => setImageBase64(x)}
            />
            
            <label className="-mb-3">Deskripsi</label>
            <Editor
                className={validation.description.hasError ? "border border-red-500" : ""}
                value={description}
                onChange={e => setDescription(e.target.value)}
            />
            {validation.description.hasError && (
                <span className="text-sm text-red-500 ml-4">{validation.description.error}</span>
            )}
        </div>
    </FullPagePopup>
}