import sgMail from '@sendgrid/mail'


sgMail.setApiKey(process.env.SENDGRID_API_KEY)


export async function POST(req){
try{
const { name, email, message } = await req.json()
if(!name || !email || !message) return new Response(JSON.stringify({error:'Missing fields'}), {status:400})


const msg = {
to: process.env.SENDGRID_TO,
from: process.env.SENDGRID_FROM,
subject: `New contact — ${name}`,
text: `Name: ${name}
Email: ${email}


${message}`,
html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p>${message}</p>`
}


await sgMail.send(msg)
return new Response(JSON.stringify({ok:true}), {status:200})
}catch(err){
console.error(err)
return new Response(JSON.stringify({error:'Failed to send'}), {status:500})
}
}