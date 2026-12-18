import { processAppointmentSubmission } from '../../lib/bookingService.ts';

const MAX_BODY_BYTES = 32 * 1024;

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed.' }, { status: 405 });
  }

  let textBody = '';
  try {
    textBody = await req.text();
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  if (Buffer.byteLength(textBody, 'utf8') > MAX_BODY_BYTES) {
    return Response.json({ error: 'Payload too large.' }, { status: 413 });
  }

  let parsedBody: unknown;
  try {
    parsedBody = textBody ? JSON.parse(textBody) : {};
  } catch {
    return Response.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const clientIp =
    req.headers.get('x-nf-client-connection-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown';

  const result = await processAppointmentSubmission(parsedBody, clientIp);
  return Response.json(result.body, { status: result.status });
}
