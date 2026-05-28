'use client'

import { use, useEffect, useState } from 'react'

export default function pages({ params }: { params: Promise<{ id: number }> }) {
    const { id } = use(params)
    const [data, setData] = useState<{
        id: number
        title: string
        content: string
    } | null>(null)
    useEffect(() => {
        fetch(`http://localhost:8080/api/v1/posts/${id}`)
            .then((res) => res.json())
            .then((data) => setData(data))
    })

    if (data === null) return <div>로딩중....</div>

    return (
        <>
            <div>글번호 : {data?.id}</div>
            <div>글번호 : {data?.title}</div>
            <div>글번호 : {data?.content}</div>
        </>
    )
}
