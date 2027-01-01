const express=require('express');
const app=express();
app.use(express.json());
let messages=[{name:'🤖 Bot',text:'Habari! Mimi ni Bot wa FREE LOVE ❤️'}];
function botReply(t){t=t.toLowerCase();
if(t.includes('habari'))return 'Habari nzuri! Karibu FREE LOVE ❤️';
if(t.includes('mambo'))return 'Poa kabisa! Wewe mambo vipi? 😊';
if(t.includes('jina'))return 'Mimi naitwa Bot wa FREE LOVE 🤖';
if(t.includes('upendo')||t.includes('love'))return 'Upendo ni mzuri sana ❤️❤️';
if(t.includes('asante'))return 'Karibu sana 😊';
if(t.includes('kwaheri'))return 'Kwaheri! Rudi tena 👋❤️';
return 'Nimekusikia 😊 Sema: habari, mambo, au upendo';}
app.get('/messages',(req,res)=>res.json(messages));
app.post('/send',(req,res)=>{messages.push({name:req.body.name||'Mgeni',text:req.body.text});messages.push({name:'🤖 Bot',text:botReply(req.body.text||'')});res.json({ok:true});});
app.get('/',(req,res)=>res.send(`
<meta name="viewport" content="width=device-width,initial-scale=1">
<body style="font-family:sans-serif;margin:0;background:#fff0f3">
<h1 style="text-align:center;color:red">❤️ FREE LOVE ❤️</h1>
<div id="chat" style="padding:10px;height:55vh;overflow:auto"></div>
<div style="padding:10px"n>
<input id="name" placeholder="Jina lako" style="width:100%;padding:12px;margin-bottom:8px;box-sizing:border-box">
<input id="text" placeholder="Andika ujumbe..." style="width:75%;padding:12px;box-sizing:border-box">
<button onclick="send()" style="width:23%;padding:12px;background:red;color:white;border:0">Tuma</button>
</div>
<script>
async function load(){let r=await fetch('/messages');let m=await r.json();document.getElementById('chat').innerHTML=m.map(x=>'<p><b style="color:red">'+x.name+':</b> '+x.text+'</p>').join('');}
async function send(){let name=document.getElementById('name').value;let text=document.getElementById('text').value;if(!text)return;await fetch('/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,text})});document.getElementById('text').value='';load();}
load();setInterval(load,2000);
</script></body>`));
app.listen(process.env.PORT || 3000,()=>console.log('FREE LOVE BOT: http://localhost:3000'));
