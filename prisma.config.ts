import { defineConfig, env } from 'prisma/config';

import 'dotenv/config';

export default defineConfig({
  schema: 'prisma/schemas.prisma',
  datasource: {
    url: env('DIRECT_URL'),
  },
});
