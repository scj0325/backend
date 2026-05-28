import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
})

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
})

export const metadata: Metadata = {
    title: 'A사이트',
    description: 'A사이트',
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html
            lang="ko"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body>
                <header>
                    <nav className="flex">
                        <Link
                            href="/"
                            className="p-2 rounded hover:bg-gray-100"
                        >
                            홈
                        </Link>
                        <Link
                            href="/posts"
                            className="p-2 rounded hover:bg-gray-100"
                        >
                            글목록
                        </Link>
                    </nav>
                </header>
                <main className="flex-1 flex flex-col">{children}</main>
                <footer className="text-center p-2">풋터</footer>
            </body>
        </html>
    )
}
