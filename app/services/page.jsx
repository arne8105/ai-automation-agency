import Link from 'next/link'


export default function Services(){
const packages = [
{name: 'Starter', price: '€350/mo', bullets: ['Small chatbot', '1 automation', 'Monthly check-in']},
{name: 'Pro', price: '€900/mo', bullets: ['Advanced chatbot', '3 automations', 'Dashboard + 2 updates/mo']},
{name: 'Elite', price: '€2,500/mo', bullets: ['Full automation suite', 'Priority support', 'Weekly updates']}
]


return (
<section className="max-w-4xl mx-auto px-6 py-12">
<h1 className="text-3xl font-bold mb-6">Services & Pricing</h1>
<p className="text-slate-600 mb-6">Pick a package or book a call and I'll tailor it to your needs.</p>


<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{packages.map(p => (
<div key={p.name} className="border rounded-lg p-6">
<div className="flex items-baseline justify-between">
<h3 className="text-xl font-semibold">{p.name}</h3>
<div className="text-xl">{p.price}</div>
</div>
<ul className="mt-4 space-y-2 text-sm text-slate-700">
{p.bullets.map(b => <li key={b}>• {b}</li>)}
</ul>
<div className="mt-6">
<Link href="/contact" className="px-4 py-2 bg-black text-white rounded">Book Call</Link>
</div>
</div>
))}
</div>
</section>
)
}