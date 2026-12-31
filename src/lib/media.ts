const contentTypes: Record<string, string> = {
  mp4: 'video/mp4',
  webm: 'video/webm',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  avif: 'image/avif',
};

const env = process.env;

function createBucket() {
  if (!env.S3_BUCKET || !env.S3_ENDPOINT) return null;

  const virtualHostedStyle = env.S3_FORCE_PATH_STYLE === 'false';
  const endpoint = new URL(env.S3_ENDPOINT);
  // Bun expects the bucket in the endpoint for virtual-hosted requests
  if (virtualHostedStyle) endpoint.hostname = `${env.S3_BUCKET}.${endpoint.hostname}`;

  return new Bun.S3Client({
    endpoint: endpoint.origin,
    bucket: env.S3_BUCKET,
    region: env.S3_REGION,
    accessKeyId: env.S3_ACCESS_KEY,
    secretAccessKey: env.S3_SECRET_KEY,
    virtualHostedStyle,
  });
}

let bucket: Bun.S3Client | null | undefined;

// without a bucket, files come from the local `media` folder
function openFile(key: string) {
  bucket ??= createBucket();
  return bucket ? bucket.file(key) : Bun.file(`media/${key}`);
}

const notFoundCodes = new Set(['ENOENT', 'NoSuchKey', 'NotFound']);

function parseRange(header: string | null, size: number) {
  const match = header?.match(/^bytes=(\d*)-(\d*)$/);
  if (!match || (!match[1] && !match[2])) return null;

  const start = match[1] ? Number(match[1]) : Math.max(size - Number(match[2]), 0);
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  return { start, end, valid: start <= end };
}

export async function serveMedia(key: string, request: Request) {
  // only pictures and videos: anything else in the bucket stays private
  const type = contentTypes[key.split('.').pop()?.toLowerCase() ?? ''];
  if (!type || key.split('/').some((part) => part === '' || part.startsWith('.'))) {
    return new Response('Not found', { status: 404 });
  }

  const file = openFile(key);
  let size: number;
  try {
    ({ size } = await file.stat());
  } catch (error) {
    if (notFoundCodes.has((error as { code?: string }).code ?? '')) {
      return new Response('Not found', { status: 404 });
    }
    console.error('Reading media failed', key, error);
    return new Response('Media storage is unavailable', { status: 502 });
  }

  const headers = new Headers({
    'Content-Type': type,
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=3600',
    'X-Content-Type-Options': 'nosniff',
  });

  // Safari only plays videos from servers that answer range requests
  const range = parseRange(request.headers.get('range'), size);
  if (range && !range.valid) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  }

  const { start, end } = range ?? { start: 0, end: size - 1 };
  headers.set('Content-Length', String(end - start + 1));
  if (range) headers.set('Content-Range', `bytes ${start}-${end}/${size}`);

  const body =
    request.method === 'HEAD' ? null : (range ? file.slice(start, end + 1) : file).stream();
  return new Response(body, { status: range ? 206 : 200, headers });
}
