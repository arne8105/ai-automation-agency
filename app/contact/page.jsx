'use client'
import { useState } from 'react'


export default function Contact(){
const [form, setForm] = useState({name:'', email:'', message:''})
const [status, setStatus] = useState(null)


async function submit(e){
e.preventDefault()
setStatus('loading')
try{
const res = await fetch('/api/contact', {
method: 'POST',
headers: {'Content-Type':'application/json'},
body: JSON.stringify(form)
})
const data = await res.json()
if(res.ok){ setStatus('success'); setForm({name:'', email:'', message:''}) }
else { setStatus('error'); console.error(data) }
}catch(err){ setStatus('error'); console.error(err) }
}


return (
<section className="max-w-2xl mx-auto px-6 py-12">
<h1 className="text-2xl font-bold mb-4">Get in touch</h1>
<p className="text-slate-600 mb-6">Book a free 10-minute call or describe what you need.</p>


<form onSubmit={submit} className="space-y-4">
<label className="block">
<span className="text-sm">Name</span>
<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="mt-1 block w-full rounded border px-3 py-2" />
</label>


<label className="block">
<span className="text-sm">Email</span>
<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="mt-1 block w-full rounded border px-3 py-2" />
</label>


<label className="block">
<span className="text-sm">Message</span>
<textarea required value={form.message} onChange={e=>setForm({...form,message:e.target.value})} className="mt-1 block w-full rounded border px-3 py-2" rows={6} />
</label>


<div>
<button type="submit" className="px-6 py-3 bg-black text-white rounded-lg" disabled={status==='loading'}>
{status==='loading' ? 'Sending...' : 'Send Message'}
</button>
{status==='success' && <div className="mt-3 text-green-600">Thanks — I will reply within 24 hours.</div>}
{status==='error' && <div className="mt-3 text-red-600">Something went wrong. Try again or email hello@yourdomain.com</div>}
</div>
</form>
</section>
)
}