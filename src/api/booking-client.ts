import type { APIRequestContext, APIResponse } from '@playwright/test';
import { apiBaseUrl } from '../config';

export type Booking = { firstname: string; lastname: string; totalprice: number; depositpaid: boolean; bookingdates: { checkin: string; checkout: string }; additionalneeds?: string };
export class BookingClient {
  constructor(private readonly request: APIRequestContext) {}
  async token(username = 'admin', password = 'password123'): Promise<APIResponse> {
    return this.request.post(`${apiBaseUrl}/auth`, { data: { username, password } });
  }
  async create(booking: Booking): Promise<APIResponse> { return this.request.post(`${apiBaseUrl}/booking`, { data: booking }); }
  async get(id: number | string): Promise<APIResponse> { return this.request.get(`${apiBaseUrl}/booking/${id}`); }
  async update(id: number, booking: Booking, token: string, method: 'PUT' | 'PATCH' = 'PUT'): Promise<APIResponse> {
    const data = method === 'PATCH' ? { firstname: booking.firstname, lastname: booking.lastname } : booking;
    return this.request.fetch(`${apiBaseUrl}/booking/${id}`, { method, data, headers: { Cookie: `token=${token}`, Accept: 'application/json' } });
  }
  async delete(id: number, token: string): Promise<APIResponse> {
    return this.request.delete(`${apiBaseUrl}/booking/${id}`, { headers: { Cookie: `token=${token}` } });
  }
}
