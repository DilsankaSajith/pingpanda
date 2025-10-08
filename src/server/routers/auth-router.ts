import { currentUser } from '@clerk/nextjs/server';
import { j, publicProcedure } from '../jstack';
import { db } from '../db';
import { Prisma } from '@/generated/prisma';

export const authRouter = j.router({
  getDatabaseSyncStatus: publicProcedure.query(async ({ c }) => {
    const auth = await currentUser();

    if (!auth) {
      return c.json({ isSynced: false });
    }

    const user = await db.user.findFirst({
      where: { externalId: auth.id },
    });

    if (!user) {
      await db.user.create({
        data: {
          quotaLimit: 100,
          email: auth.emailAddresses[0]?.emailAddress!,
          externalId: auth.id,
        } as Prisma.UserUncheckedCreateInput,
      });

      return c.json({ isSynced: true });
    }

    return c.json({ isSynced: true });
  }),
});
