#!/usr/bin/env python3
"""Writes the donation page with the name and UPI ID from site.json. Needs: pip install segno"""
import re, sys, io, json, pathlib, urllib.parse, segno
top = pathlib.Path(__file__).resolve().parent.parent
root = top / 'maths'
site = json.loads((top / 'site.json').read_text())
upi, name = site['upi'], site['name']
if not re.fullmatch(r'[A-Za-z0-9._-]{2,256}@[A-Za-z][A-Za-z0-9]{1,63}', upi): sys.exit('This is not a UPI ID. It looks like name@bank.')
link = f'upi://pay?pa={upi}&pn={urllib.parse.quote(name)}&cu=INR'
out = io.BytesIO(); segno.make(link, error='m', micro=False).save(out, kind='svg', scale=1, border=4, xmldecl=False, svgns=True, omitsize=True, dark='#15181f', light='#fff')
qr = out.getvalue().decode().strip().replace('<svg ', '<svg role="img" aria-label="QR code to pay with a UPI app" style="width:240px;max-width:100%;border-radius:12px;display:block" ')
page = (root / 'guide.html').read_text()
page = re.sub(r'\n?<!--seo-->.*?<!--/seo-->', '', page, flags=re.S)
page = re.sub(r'<meta name="(claude:search|description)"[^>]*>\n?', '', page)
page = re.sub(r'<title>.*?</title>', '<title>Support this site</title>', page).replace(' aria-current="page"', '')
main = f'''<main style="max-width:860px"><p>Nothing is locked, and nobody has to pay. If the site helped your family or your class and you want to give something back, you can.</p>
<p><b>Students: please don’t pay.</b> This part is for grown-ups. You can help by showing the site to a friend.</p>
<div class="pair2" style="margin-top:24px"><section class="way" style="background:var(--card);color:var(--ink)"><h2>Give with UPI</h2><p style="color:inherit">On a computer, scan this code with any UPI app.</p>{qr}<p style="color:inherit">On a phone, use the button. If it doesn’t open your app, copy the UPI ID and pay to it in the app.</p><p style="color:inherit">UPI ID: <b id="upi" style="overflow-wrap:anywhere">{upi}</b></p><div class="row"><a class="b" href="{link.replace('&', '&amp;')}">Open my UPI app</a><button class="b" id="copy">Copy the UPI ID</button></div><p id="said" role="status" style="color:inherit"></p></section>
<section class="way"><h2>Give without money</h2><p>Send the site to one student, parent or teacher who could use it.</p><div class="row"><button class="b" id="share">Share this site</button></div><p>Found a mistake or a sentence that is hard to understand? <a href="{site['repo']}/issues">Tell us on GitHub</a>. It helps every student after you.</p><h2>Good to know</h2><p>You choose the amount in your app. Check the name that your app shows before you pay. The money is a personal gift to the person who makes this site. It is not a donation to a registered charity, so there is no tax receipt. We never call or write to ask for money, a PIN or an OTP.</p></section></div></main>
<script>
{{const $=i=>document.getElementById(i),say=t=>$('said').textContent=t,home=new URL('index.html',location.href).href,text='Free maths lessons for Classes 6 to 10. Play with the idea first, then solve it step by step: ';
const copy=async(t,ok)=>{{try{{await navigator.clipboard.writeText(t);say(ok)}}catch(e){{const r=document.createRange();r.selectNodeContents($('upi'));getSelection().removeAllRanges();getSelection().addRange(r);say('Press and hold the ID to copy it.')}}}};
$('copy').onclick=()=>copy($('upi').textContent,'Copied. Now open your UPI app and pay to this ID.');
$('share').onclick=async()=>{{if(navigator.share)try{{await navigator.share({{title:document.title,text,url:home}});return}}catch(e){{if(e.name==='AbortError')return}}open('https://wa.me/?text='+encodeURIComponent(text+home),'_blank','noopener')}}}}
</script></body></html>
'''
page = re.sub(r'<h1[^>]*>.*?</h1>\s*<p[^>]*>.*?</p>', '<h1>Support <em>this site</em></h1><p>Every lesson is free and stays free.</p>', page, count=1, flags=re.S)
page = re.sub(r'<div class="chips" id="pick"[^>]*>.*?</div>', '', page, flags=re.S)
page = re.sub(r'<main.*', lambda m: main, page, flags=re.S)
(root / 'support.html').write_text(page)
print('support.html written')
