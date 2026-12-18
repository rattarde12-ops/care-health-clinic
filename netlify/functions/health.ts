import { getHealthPayload } from '../../lib/bookingService.ts';

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'GET') {
    return Response.json({ error: 'Method not allowed.' }, { status: 405 });
  }
  return Response.json(getHealthPayload(), { status: 200 });
}
