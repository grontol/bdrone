export type ProjectData = {
    _id: string
    name: string
    description: string
    image: string
}

export type ProjectInputData = Omit<ProjectData, '_id'>

export type ArticleData = {
    _id: string
    title: string
    content: string
    image: string
}

export type ArticleInputData = Omit<ArticleData, '_id'>