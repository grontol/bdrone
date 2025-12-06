import { FormSection } from "@/components/FormSection";
import { FullPagePopup } from "@/components/FullPagePopup";
import { ArticleApi } from "@/data/article-api";
import { required, useValidation } from "@/hooks/validation";
import { ArticleData } from "@/types";
import { Button, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Editor from "react-simple-wysiwyg"
import { ImageInput } from "@/components/ImageInput";

type Props = {
    open: boolean
    data: ArticleData | null
    onClose?: () => void
    onRefresh?: () => void
}

export function InputArticle(props: Props) {
    const [title, setTitle] = useState(props.data?.title ?? "")
    const [content, setContent] = useState(props.data?.content ?? "")
    const [image, setImage] = useState(props.data?.image ?? "")
    const [imageBase64, setImageBase64] = useState("")
    
    const [isLoading, setIsLoading] = useState(false)
    
    const [validation, validate, reset] = useValidation({
        title: { state: title, validators: [required()] },
        content: { state: content, validators: [required()] },
    })
    
    useEffect(() => {
        if (props.open) {
            setTitle(props.data?.title ?? "")
            setContent(props.data?.content ?? "")
            setImage(props.data?.image ?? "")
            setImageBase64("")
        }
        
        reset()
      // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [props.open, props.data])
    
    async function save() {        
        if (!validate()) return
        
        setIsLoading(true)
        const res = props.data?._id ? await ArticleApi.update(props.data._id, {
            title,
            content,
            image: imageBase64,
        }) : await ArticleApi.insert({
            title,
            content,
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
        title="Artikel"
        subtitle="Input Data Artikel"
        open={props.open}
        onClose={props.onClose}
        contentClass="flex flex-col gap-4"
        action={<div className="flex gap-2">
            <Button disabled={isLoading} variant="contained" color="warning" onClick={props.onClose}>Batal</Button>
            <Button disabled={isLoading} variant="contained" onClick={save}>Simpan</Button>
        </div>}
    >
        <div className="flex flex-col gap-4">
            <label className="-mb-3">Title</label>
            <TextField
                required={true}
                value={title}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
                error={validation.title.hasError}
                helperText={validation.title.error}
            />
            
            <label className="-mb-3">Gambar</label>
            <ImageInput
                initial={image}
                onSet={x => setImageBase64(x)}
            />
            
            <label className="-mb-3">Konten</label>
            <Editor
                className={validation.content.hasError ? "border border-red-500" : ""}
                value={content}
                onChange={e => setContent(e.target.value)}
            />
            {validation.content.hasError && (
                <span className="text-sm text-red-500 ml-4">{validation.content.error}</span>
            )}
        </div>
    </FullPagePopup>
}