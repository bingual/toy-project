import { prisma } from '$lib/server/db/client';
import { providers } from '$lib/utils/providers';

import { PrismaAdapter } from '@auth/prisma-adapter';
import { DefaultSession, SvelteKitAuth } from '@auth/sveltekit';

declare module '@auth/sveltekit' {
  interface Session {
    user: { id: string } & DefaultSession['user'];
  }
}

export const { handle, signIn, signOut } = SvelteKitAuth({
  adapter: PrismaAdapter(prisma),
  providers,
  trustHost: true,
});
