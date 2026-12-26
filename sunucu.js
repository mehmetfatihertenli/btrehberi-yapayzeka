// Videoyu parça parça verir. Telefonlar (özellikle iPhone) ve ileri sarma bunu ister; düz dosya sunumu aralık isteğini karşılamıyor.
const BOY = {"/makine-nasil-gorur/video.mp4":17254156,"/makine-nasil-ogrenir/video.mp4":17269408,"/sohbet-botu-nasil-konusur/video.mp4":17356895,"/yapay-zeka-neden-uydurur/video.mp4":16123473,"/siradaki-videoyu-kim-secti/video.mp4":15980015}; // derle.mjs doldurur: yol → bayt
const parca = async (govde, bas, uzunluk) => {
  const { readable, writable } = new FixedLengthStream(uzunluk), okur = govde.getReader({ mode: 'byob' }), yazar = writable.getWriter();
  const is = (async () => {
    let atla = bas, kalan = uzunluk, buf = new ArrayBuffer(1 << 20);
    while (kalan > 0) {
      const { value, done } = await okur.readAtLeast(1, new Uint8Array(buf)); if (!value?.byteLength) { if (done) break; continue; }
      const p = value.subarray(Math.min(atla, value.byteLength), Math.min(value.byteLength, atla + kalan)); atla = Math.max(0, atla - value.byteLength);
      if (p.byteLength) { await yazar.write(p.slice()); kalan -= p.byteLength; }
      buf = value.buffer;
    }
    await okur.cancel(); await yazar.close();
  })().catch(() => {});
  return [readable, is];
};
export default {
  async fetch(istek, env, ctx) {
    const aralik = /^bytes=(\d*)-(\d*)$/.exec(istek.headers.get('range') || '');
    if (istek.method !== 'GET' || !aralik || (!aralik[1] && !aralik[2])) {
      const r = await env.ASSETS.fetch(istek), y = new Response(r.body, r); if (r.ok) y.headers.set('accept-ranges', 'bytes'); return y;
    }
    const url = new URL(istek.url); url.search = ''; const dosya = () => env.ASSETS.fetch(new Request(url)), r = await dosya(), boy = +r.headers.get('content-length') || BOY[url.pathname];
    if (r.status !== 200 || !boy) return r;
    let a = aralik[1] ? +aralik[1] : Math.max(0, boy - +aralik[2]), z = aralik[1] && aralik[2] ? Math.min(+aralik[2], boy - 1) : boy - 1;
    if (a >= boy || a > z) { await r.body?.cancel(); return new Response(null, { status: 416, headers: { 'content-range': `bytes */${boy}` } }); }
    const bas = { 'content-type': 'video/mp4', 'accept-ranges': 'bytes', 'content-range': `bytes ${a}-${z}/${boy}`, etag: r.headers.get('etag') || '', 'cache-control': 'public, max-age=0, must-revalidate' };
    // Önbellekte bütün dosya varsa parçayı Cloudflare kendisi keser
    const anahtar = `${url}?v=${encodeURIComponent(bas.etag)}`, c = caches.default, h = await c.match(new Request(anahtar, { headers: { range: `bytes=${a}-${z}` } }));
    if (h?.status === 206) { ctx.waitUntil(r.body.cancel()); return new Response(h.body, { status: 206, headers: { ...bas, 'content-length': String(z - a + 1) } }); }
    ctx.waitUntil((async () => { const t = await dosya(); await c.put(anahtar, new Response(t.body, { headers: { 'content-type': 'video/mp4', 'content-length': String(boy), 'cache-control': 'public, max-age=604800' } })); })().catch(() => {}));
    const [govde, is] = await parca(r.body, a, z - a + 1); ctx.waitUntil(is); return new Response(govde, { status: 206, headers: bas });
  },
};
