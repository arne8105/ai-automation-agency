import Link from 'next/link'


export default function Home(){
return (
<section className="max-w-4xl mx-auto px-6 py-16">
<div className="text-center">
<h1 className="text-4xl md:text-5xl font-extrabold mb-4">I automate your business so you make more money with less work.</h1>
<p className="text-lg text-slate-600 mb-6">AI chatbots, automations, dashboards, and custom apps — built fast and maintained monthly.</p>
<div className="flex items-center justify-center gap-4">
<Link href="/contact" className="px-6 py-3 bg-black text-white rounded-lg">Book a Free 10-Minute Call</Link>
<Link href="/services" className="px-6 py-3 border rounded-lg">See Services</Link>
</div>
</div>


<div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
<Feature title="AI Chatbots" desc="Handle bookings, FAQs, reminders and increase conversions." />
<Feature title="Automations" desc="Automate leads, follow-ups, and repetitive tasks." />
<Feature title="Dashboards" desc="Internal tools that help you run your business faster." />
</div>


<section className="mt-12 bg-slate-50 p-6 rounded-lg">
<h3 className="text-2xl font-semibold">How it works</h3>
<ol className="list-decimal ml-6 mt-3 space-y-2 text-slate-700">
<li>Book a short call</li>
<li>We scope a small win that saves time or drives revenue</li>
<li>I build & deploy; you start seeing results</li>
</ol>
</section>
</section>
)
}


function Feature({title, desc}){
return (
<div className="p-6 border rounded-lg">
<h4 className="font-semibold mb-2">{title}</h4>
<p className="text-sm text-slate-600">{desc}</p>
</div>
)
}