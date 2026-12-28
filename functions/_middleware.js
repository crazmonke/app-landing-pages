// Cloudflare Pages Functions middleware.
// Routes <app>.upsignaltrader.com/ to /apps/<app>/index.html in the static
// asset bucket, so each app only needs a wildcard custom domain (no separate
// Pages project per app). All other paths (assets, apps.json, css) pass
// through untouched regardless of hostname, since they're shared files.

const ROOT_HOSTS = ["upsignaltrader.com", "www.upsignaltrader.com"];

// ---- 접속 국가별 기본 언어 -------------------------------------------------
// 한국(KR)이 아닌 나라에서 한국어 페이지(/, /about, /privacy, /blog/<글>, 분류·보관함·검색 등 목록)로 들어오면
// 영어 페이지(/en/...)로 보냅니다. 국가는 Cloudflare 가 붙이는 request.cf.country 를 씁니다.
//  - 사용자가 언어 전환 링크로 고른 언어(site_lang 쿠키)가 있으면 국가보다 우선합니다.
//  - 검색 엔진·링크 미리보기 봇은 보내지 않습니다(한국어 색인·공유 미리보기를 지키기 위해).
//  - 국가를 알 수 없으면(로컬 개발 등) 아무것도 하지 않습니다.
//  - /en/ 으로 직접 온 사람은 그대로 둡니다(영어 → 한국어 강제 이동 없음).
const BOT_RE = /bot|crawl|spider|slurp|google-|-google|googleother|facebookexternalhit|embedly|preview|whatsapp|telegram|discord|kakaotalk|yeti|daum|headless|lighthouse|pagespeed/i;

function getCookie(request, name) {
  const m = (request.headers.get("Cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]*)"));
  return m ? decodeURIComponent(m[1]) : "";
}

// 한국어 주소 → 대응하는 영어 주소 (없으면 null)
function englishPathFor(pathname) {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p === "/" || p === "/blog") return "/en/";
  if (p === "/about" || p === "/privacy") return `/en${p}/`;
  return /^\/(blog|page|category|archive)\/.+$|^\/(archive|search)$/.test(p) ? `/en${p}/` : null;
}

async function maybeRedirectToEnglish(context, url) {
  const { request, env } = context;
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const enPath = englishPathFor(url.pathname);
  if (!enPath) return null;
  if (BOT_RE.test(request.headers.get("User-Agent") || "")) return null;

  const pref = getCookie(request, "site_lang");
  let wantEnglish;
  if (pref === "en" || pref === "ko") {
    wantEnglish = pref === "en";
  } else {
    const country = String((request.cf && request.cf.country) || request.headers.get("CF-IPCountry") || "").toUpperCase();
    if (!/^[A-Z]{2}$/.test(country) || country === "XX" || country === "T1") return null; // 알 수 없음·Tor
    wantEnglish = country !== "KR";
  }
  if (!wantEnglish) return null;

  // 글·목록 주소는 영어판이 실제로 있을 때만 보낸다
  if (enPath !== "/en/") {
    // 영어 문서(lang="en")인지까지 본다
    const probe = await env.ASSETS.fetch(new Request(new URL(enPath, url)));
    if (!probe.ok || !(await probe.text()).includes('<html lang="en"')) return null;
  }
  const target = new URL(enPath, url);
  target.search = url.search;
  return new Response(null, {
    status: 302,
    headers: { Location: target.toString(), "Cache-Control": "private, no-store", Vary: "Cookie, CF-IPCountry" },
  });
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const host = url.hostname;

  const isRoot =
    ROOT_HOSTS.includes(host) ||
    host.endsWith(".pages.dev") ||
    host === "localhost";

  if (isRoot) {
    const redirect = await maybeRedirectToEnglish(context, url);
    if (redirect) return redirect;
    // /blog 는 따로 페이지가 없고 홈이 글 목록이다 (404 페이지가 생기기 전에는 홈이 그대로 보이던 주소)
    const blogRoot = url.pathname.match(/^(\/en)?\/blog\/?$/);
    if (blogRoot) return Response.redirect(new URL(`${blogRoot[1] || ""}/`, url).toString(), 301);
    const res = await context.next();
    if (englishPathFor(url.pathname)) {
      // 이 주소의 응답은 국가·쿠키에 따라 달라지므로 공유 캐시가 섞지 않게 한다
      const out = new Response(res.body, res);
      out.headers.append("Vary", "Cookie, CF-IPCountry");
      return out;
    }
    return res;
  }
  if (url.pathname !== "/") {
    return context.next();
  }

  const subdomain = host.split(".")[0];
  url.pathname = `/apps/${subdomain}/`;
  return env.ASSETS.fetch(new Request(url, request));
}
