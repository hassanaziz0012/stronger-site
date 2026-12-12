// Static assets ignore Range headers, which stops video seeking (and Safari
// playback). Only the MP4s are routed here; everything else is served directly.
export default {
  async fetch(request, env) {
    const headers = new Headers(request.headers);
    const range = headers.get("Range");
    headers.delete("Range");
    const asset = await env.ASSETS.fetch(new Request(request, { headers }));
    if (asset.status !== 200) return asset;

    const out = new Headers(asset.headers);
    out.set("Accept-Ranges", "bytes");
    const whole = () => new Response(asset.body, { status: 200, headers: out });

    // Anything but a single byte range gets the whole file.
    const match = /^bytes=(\d*)-(\d*)$/.exec(range || "");
    if (request.method !== "GET" || !match || (!match[1] && !match[2])) return whole();
    const ifRange = request.headers.get("If-Range");
    if (ifRange && ifRange !== asset.headers.get("ETag")) return whole();

    const body = await asset.arrayBuffer();
    const size = body.byteLength;
    let start, end;
    if (match[1]) {
      start = Number(match[1]);
      end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
      if (match[2] && Number(match[2]) < start) {
        return new Response(body, { status: 200, headers: out });
      }
    } else {
      // "bytes=-500" means the last 500 bytes.
      start = Math.max(size - Number(match[2]), 0);
      end = size - 1;
    }

    if (start >= size || end < start) {
      return new Response(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${size}`, "Accept-Ranges": "bytes" },
      });
    }

    out.set("Content-Range", `bytes ${start}-${end}/${size}`);
    out.set("Content-Length", String(end - start + 1));
    return new Response(body.slice(start, end + 1), { status: 206, headers: out });
  },
};
