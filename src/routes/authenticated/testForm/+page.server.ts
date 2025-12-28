import { testSchema } from '$lib/schemas/schema';
import { prisma } from '$lib/server/db/client';

import { fail, RequestEvent } from '@sveltejs/kit';
import * as R from 'remeda';

import type { Actions } from './$types';

const httpStatus = (success: boolean) => {
  return success ? 200 : 400;
};

export const actions = {
  register: async ({ request }: RequestEvent) => {
    try {
      const formData = Object.fromEntries(await request.formData());
      const parseFormData = testSchema.safeParse(formData);

      if (!parseFormData.success) {
        const errors = R.map(parseFormData.error.issues, (error) => ({
          field: error.path.at(0),
          message: error.message,
        }));

        return fail(httpStatus(parseFormData.success), { error: true, errors });
      }

      const { title, content } = parseFormData.data;

      await prisma.test.create({
        data: { title, content },
      });

      return {
        status: httpStatus(true),
        success: true,
      };
    } catch (e) {
      console.error('error', e);
      return fail(500, {
        success: false,
        message: e instanceof Error ? e.message : String(e),
      });
    }
  },
} satisfies Actions;
