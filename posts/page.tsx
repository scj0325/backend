'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
export default function page() {
    const [posts, setPosts] = useState<{ id: number; title: String }[]>([])
    useEffect(() => {
        fetch('http://localhost:8080/api/v1/posts')
            .then((res) => res.json())
            .then((data) => setPosts(data))
    }, [])

    if (posts.length === 0) return <div>로딩중...</div>

    return (
        <>
            <h1>글 목록</h1>

            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <Link href={`/posts/${post.id}`}>{post.title}</Link>
                    </li>
                ))}
            </ul>
        </>
    )
}
