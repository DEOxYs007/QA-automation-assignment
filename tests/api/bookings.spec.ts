import { test, expect } from '@playwright/test';
import { BookingClient, type Booking } from '../../src/api/booking-client';

test.use({ trace: 'off' });

const makeBooking = (): Booking => ({
  firstname: 'Harsh', lastname: 'QA', totalprice: 120, depositpaid: true,
  bookingdates: { checkin: '2027-01-10', checkout: '2027-01-12' }, additionalneeds: 'Breakfast',
});

async function createToken(client: BookingClient): Promise<string> {
  const response = await client.token();
  expect(response.status()).toBe(200);
  const body = await response.json() as { token?: string };
  expect(body.token).toBeTruthy();
  return body.token!;
}

test('@smoke booking lifecycle: create, read, PUT, PATCH and delete', async ({ request }) => {
  const client = new BookingClient(request);
  const token = await createToken(client);
  const created = await client.create(makeBooking());
  expect(created.status()).toBe(200);
  const { bookingid } = await created.json() as { bookingid: number };
  expect(bookingid).toBeGreaterThan(0);
  try {
    const fetched = await client.get(bookingid);
    expect(fetched.status()).toBe(200);
    expect(await fetched.json()).toMatchObject({ firstname: 'Harsh', lastname: 'QA', totalprice: 120 });

    const replacement = { ...makeBooking(), firstname: 'Updated', totalprice: 180 };
    const put = await client.update(bookingid, replacement, token, 'PUT');
    expect(put.status()).toBe(200);
    expect(await put.json()).toMatchObject({ firstname: 'Updated', totalprice: 180 });

    const patch = await client.update(bookingid, replacement, token, 'PATCH');
    expect(patch.status()).toBe(200);
    expect(await patch.json()).toMatchObject({ firstname: 'Updated', lastname: 'QA' });
  } finally {
    const deleted = await client.delete(bookingid, token);
    expect([200, 201, 202, 204]).toContain(deleted.status());
  }
  const missing = await client.get(bookingid);
  expect(missing.status()).toBe(404);
});

test('@regression invalid create payload is rejected', async ({ request }) => {
  const response = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: { firstname: 'MissingFields' },
  });
  expect([400, 500]).toContain(response.status());
});

test('@regression missing booking ID returns not found', async ({ request }) => {
  const response = await request.get('https://restful-booker.herokuapp.com/booking/999999999');
  expect(response.status()).toBe(404);
});

test('@regression invalid credentials do not issue a token', async ({ request }) => {
  const client = new BookingClient(request);
  const response = await client.token('admin', 'incorrect');
  expect([200, 401, 403]).toContain(response.status());
  if (response.status() === 200) {
    const body = await response.json() as { token?: string; reason?: string };
    expect(body.token ?? body.reason).toBeTruthy();
    expect(body.token).toBeUndefined();
  }
});
