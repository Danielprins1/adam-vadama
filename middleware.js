/**
 * Password gate (Vercel Routing Middleware). Runs on the server for every
 * request, so nothing of the app is delivered without the password.
 *
 * Env vars (Vercel → Project → Settings → Environment Variables):
 *   SITE_PASSWORD  the shared password
 *   AUTH_SECRET    random string used to sign the session cookie
 * Changing SITE_PASSWORD logs everyone out.
 */
import { next } from '@vercel/functions';

export const config = { matcher: '/:path*' };

const COOKIE = 'av_session';
const MAX_AGE = 60 * 60 * 24 * 60; // 60 days
const PUBLIC = [/^\/icons\//, /^\/manifest\.webmanifest$/, /^\/favicon/];

async function token() {
  const data = new TextEncoder().encode(`${process.env.SITE_PASSWORD}::${process.env.AUTH_SECRET}`);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

function cookieValue(req, name) {
  const m = (req.headers.get('cookie') || '').match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return m ? m[1] : '';
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const isNl = (req) => /^\s*nl/i.test(req.headers.get('accept-language') || '');
const TXT = {
  nl: { title: 'Inloggen', intro: 'Deze omgeving is alleen voor deelnemers, ouders en madrichiem.', pw: 'Wachtwoord', go: 'Inloggen', bad: 'Wachtwoord klopt niet. Probeer het opnieuw.', unset: 'Wachtwoord nog niet ingesteld.' },
  en: { title: 'Log in', intro: 'This site is for participants, parents and madrichiem only.', pw: 'Password', go: 'Log in', bad: 'Wrong password. Please try again.', unset: 'Password not set yet.' },
};

function loginPage(error, nextPath, lang = 'nl') {
  const x = TXT[lang];
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0d0f0e" media="(prefers-color-scheme: dark)"><meta name="color-scheme" content="light dark"><meta name="robots" content="noindex,nofollow">
<link rel="icon" href="/icons/favicon.svg"><link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<title>Adam v’Adama · ${x.title}</title>
<style>
*{box-sizing:border-box}html,body{height:100%}
body{margin:0;font:16px/1.5 ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#121412;
background:#fff radial-gradient(70% 45% at 15% 10%,rgba(2,174,110,.28),transparent 70%),radial-gradient(60% 40% at 90% 90%,rgba(201,138,108,.28),transparent 70%);
display:grid;place-items:center;padding:24px;padding-bottom:max(24px,env(safe-area-inset-bottom))}
main{width:min(100%,380px);display:grid;gap:18px;justify-items:center;text-align:center}
img{width:64px;height:64px}
h1{margin:0;font-size:34px;line-height:1.05;letter-spacing:-.035em;font-weight:700}
p{margin:0;color:#5f6460}
form{width:100%;display:grid;gap:12px;margin-top:6px;padding:16px;border-radius:28px;
background:linear-gradient(165deg,rgba(255,255,255,.62),rgba(255,255,255,.3));
-webkit-backdrop-filter:blur(16px) saturate(200%);backdrop-filter:blur(16px) saturate(200%);
box-shadow:inset 0 1.5px 0 #fff,inset 0 0 22px rgba(255,255,255,.3),0 12px 36px rgba(18,20,18,.12)}
label{text-align:left;font-size:14px;font-weight:600}
input{width:100%;height:52px;border-radius:16px;border:1.5px solid #d6d9d4;padding:0 16px;font:inherit;font-size:16px;background:rgba(255,255,255,.85)}
input:focus{outline:none;border-color:#00794b;box-shadow:0 0 0 3px rgba(0,121,75,.18)}
button{height:52px;border:0;border-radius:999px;background:#121412;color:#fff;font:inherit;font-weight:600;font-size:17px;cursor:pointer}
button:active{transform:scale(.97)}
@media (prefers-color-scheme:dark){body{color:#eef1ee;background-color:#0d0f0e}p{color:#9aa19b}form{background:linear-gradient(165deg,rgba(40,44,41,.7),rgba(30,33,31,.5));box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 12px 36px rgba(0,0,0,.5)}input{background:#171a18;border-color:#3a3f3b;color:#eef1ee}button{background:#eef1ee;color:#0d0f0e}.err{color:#ff8a80}}
.err{color:#b4231b;font-weight:600;font-size:14px}
</style></head><body><main>
<img src="/icons/icon-192.png" alt="JNF">
<h1>Adam v’Adama</h1>
<p>${x.intro}</p>
<form method="post" action="/api/login">
<label for="pw">${x.pw}</label>
<input id="pw" name="password" type="password" autocomplete="current-password" required autofocus>
<input type="hidden" name="next" value="${esc(nextPath)}">
${error ? `<p class="err" role="alert">${esc(error)}</p>` : ''}
<button type="submit">${x.go}</button>
</form></main></body></html>`;
}

const html = (body, status) => new Response(body, {
  status,
  headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
});

export default async function middleware(request) {
  const url = new URL(request.url);
  const path = url.pathname;
  if (PUBLIC.some((r) => r.test(path))) return next();

  if (!process.env.SITE_PASSWORD || !process.env.AUTH_SECRET) {
    return html(`<p>${TXT[isNl(request) ? 'nl' : 'en'].unset}</p>`, 503);
  }
  const good = await token();

  if (path === '/api/logout') {
    return new Response(null, { status: 303, headers: { Location: '/', 'Set-Cookie': `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax` } });
  }

  if (path === '/api/login' && request.method === 'POST') {
    const form = await request.formData();
    const pw = String(form.get('password') || '');
    let dest = String(form.get('next') || '/');
    if (!dest.startsWith('/') || dest.startsWith('//')) dest = '/';
    if (safeEqual(pw, process.env.SITE_PASSWORD)) {
      return new Response(null, {
        status: 303,
        headers: { Location: dest, 'Set-Cookie': `${COOKIE}=${good}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`, 'cache-control': 'no-store' },
      });
    }
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return html(loginPage(TXT[isNl(request) ? 'nl' : 'en'].bad, dest, isNl(request) ? 'nl' : 'en'), 401);
  }

  if (safeEqual(cookieValue(request, COOKIE), good)) return next();
  return html(loginPage('', path + url.search), 401);
}
