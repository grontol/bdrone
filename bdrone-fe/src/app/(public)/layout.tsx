import Link from "next/link";

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return <div className="flex flex-col h-screen overflow-hidden">
        <header className="w-full py-6 px-6 flex justify-between items-center bg-white shadow-sm">
            <Link href="/">
                <h1 className="text-2xl font-bold">Wiji Dev</h1>
            </Link>
            
            <nav className="space-x-6 hidden md:block">
                <Link href="/projects" className="hover:text-gray-600">Projects</Link>
                <Link href="/articles" className="hover:text-gray-600">Articles</Link>
                <Link href="/admin" className="hover:text-gray-600">Admin</Link>
            </nav>
        </header>
        
        <div className="flex flex-col flex-1 overflow-auto">
            {children}
        </div>
    </div>
}