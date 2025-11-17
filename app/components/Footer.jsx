export default function Footer(){
return (
<footer className="w-full border-t mt-12">
<div className="max-w-4xl mx-auto px-6 py-8 text-sm text-slate-600">
<div>© {new Date().getFullYear()} AuralisPhoenix — Built with care.</div>
<div className="mt-2">Privacy • Terms</div>
</div>
</footer>
)
}