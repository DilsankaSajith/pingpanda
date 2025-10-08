import { jstack } from 'jstack';
import { db } from './db';
import { currentUser } from '@clerk/nextjs/server';
import { HTTPException } from 'hono/http-exception';

interface Env {
  Bindings: {};
}

export const j = jstack.init<Env>();

const authMiddleware = j.middleware(async ({ c, next }) => {
  const authHeader = c.req.header('Authorization');

  if (authHeader) {
    const apiKey = authHeader.split(' ')[1]; // Bearer <API_KEY>

    const user = await db.user.findUnique({
      where: { apiKey },
    });

    if (user) return next({ user });
  }

  const auth = await currentUser();

  if (!auth) {
    throw new HTTPException(401, { message: 'Unauthorized' });
  }

  const user = await db.user.findUnique({
    where: {
      externalId: auth.id,
    },
  });

  if (!user) {
    throw new HTTPException(401, { message: 'Unauthorized' });
  }

  return next({ user });
});

/**
 * Public (unauthenticated) procedures
 *
 * This is the base piece you use to build new queries and mutations on your API.
 */
export const publicProcedure = j.procedure;
export const privateProcedure = publicProcedure.use(authMiddleware);
