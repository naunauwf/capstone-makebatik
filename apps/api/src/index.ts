import { createApp } from './app';
import { loadEnvConfig } from './config/env';

const config = loadEnvConfig();
const app = createApp({ config }).listen(config.port);

console.log(
  `Batik AI API listening on http://${app.server?.hostname ?? 'localhost'}:${app.server?.port ?? config.port}`,
);
