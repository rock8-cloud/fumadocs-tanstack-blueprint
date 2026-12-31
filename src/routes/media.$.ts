import { createFileRoute } from '@tanstack/react-router';
import { serveMedia } from '@/lib/media';

export const Route = createFileRoute('/media/$')({
  server: {
    handlers: {
      GET: ({ params, request }) => serveMedia(params._splat ?? '', request),
      HEAD: ({ params, request }) => serveMedia(params._splat ?? '', request),
    },
  },
});
