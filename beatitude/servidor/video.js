/* Só trata dos vídeos: o iPhone e o Safari pedem-nos aos bocados (Range) e o alojamento de ficheiros não responde a isso. */
export default {
  async fetch(pedido, env) {
    const faixa = /^bytes=(\d*)-(\d*)$/.exec(pedido.headers.get("range") || "");
    if (pedido.method !== "GET" || !faixa || (!faixa[1] && !faixa[2])) {
      const r = await env.ASSETS.fetch(pedido), h = new Headers(r.headers); h.set("accept-ranges", "bytes");
      return new Response(r.body, { status: r.status, headers: h });
    }
    const r = await env.ASSETS.fetch(new Request(pedido.url));
    if (r.status !== 200) return r;
    const tudo = await r.arrayBuffer(), total = tudo.byteLength, h = new Headers(r.headers);
    const ini = faixa[1] ? +faixa[1] : Math.max(0, total - +faixa[2]);
    const fim = faixa[1] && faixa[2] ? Math.min(+faixa[2], total - 1) : total - 1;
    if (ini > fim) return new Response(null, { status: 416, headers: { "content-range": `bytes */${total}` } });
    h.set("accept-ranges", "bytes"); h.set("content-range", `bytes ${ini}-${fim}/${total}`); h.set("content-length", fim - ini + 1);
    return new Response(new Uint8Array(tudo, ini, fim - ini + 1), { status: 206, headers: h });
  }
};
