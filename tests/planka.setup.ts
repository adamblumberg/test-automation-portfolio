import { test as setup, expect } from '@playwright/test';
import { admin } from './admin';

// A new Planka asks each user to accept its terms at first sign-in.
// Doing that once here lets every other test start from a normal sign-in.
setup('accept the terms for the admin user', async ({ request }) => {
  const signIn = await request.post('/api/access-tokens', {
    data: { emailOrUsername: admin.username, password: admin.password },
  });
  if (signIn.ok()) return; // Already accepted on an earlier run.

  const { step, pendingToken } = await signIn.json();
  expect(step).toBe('accept-terms');

  const terms = await (await request.get('/api/terms')).json();
  const accepted = await request.post('/api/access-tokens/accept-terms', {
    data: { pendingToken, signature: terms.item.signature },
  });
  expect(accepted.ok()).toBe(true);
});
