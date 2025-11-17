import Link from 'next/link'


export default function Header(){
return (
<header className="w-full border-b bg-white">
<div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
<Link href="/" className="text-xl font-semibold">AuralisPhoenix</Link>
<nav className="space-x-4">
<Link href="/services" className="hover:underline">Services</Link>
<Link href="/contact" className="px-4 py-2 bg-black text-white rounded-lg">Contact</Link>
</nav>
</div>
</header>
)
}