import './globals.css'
import Header from './components/Header'
import Footer from './components/Footer'


export const metadata = {
title: 'AuralisPhoenix',
description: 'AI chatbots, automations, dashboards, and custom apps — built fast and maintained monthly.'
}


export default function RootLayout({ children }) {
return (
<html lang="en">
<body className="bg-white text-slate-800 antialiased">
<Header />
<main className="min-h-[70vh]">{children}</main>
<Footer />
</body>
</html>
)
}