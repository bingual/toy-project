import type { Provider } from '@auth/sveltekit/providers';
import GitHub from '@auth/sveltekit/providers/github';

export const providers: Provider[] = [GitHub];

export const providerMap = providers.map((provider) => {
  const data = typeof provider === 'function' ? provider() : provider;
  return { id: data.id, name: data.name };
});
