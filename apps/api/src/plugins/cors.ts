import { cors } from '@elysiajs/cors';

export function createCorsPlugin(allowedOrigins: string[]) {
  return cors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: false,
  });
}
