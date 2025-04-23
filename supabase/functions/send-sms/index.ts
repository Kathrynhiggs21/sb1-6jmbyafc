// Edge function for sending SMS messages using Twilio
import { createClient } from 'npm:twilio@4.20.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

interface SMSRequest {
  to: string;
  body: string;
}

Deno.serve(async (req: Request) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  try {
    // Get environment variables
    const TWILIO_ACCOUNT_SID = Deno.env.get('TWILIO_ACCOUNT_SID');
    const TWILIO_AUTH_TOKEN = Deno.env.get('TWILIO_AUTH_TOKEN');
    const TWILIO_PHONE_NUMBER = Deno.env.get('TWILIO_PHONE_NUMBER');

    if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_PHONE_NUMBER) {
      throw new Error('Missing Twilio configuration');
    }

    const client = createClient(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
    const { to, body }: SMSRequest = await req.json();

    // Validate the request
    if (!to || !body) {
      return new Response(
        JSON.stringify({ error: 'Phone number and message body are required' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Normalize phone number (ensure it starts with +)
    const normalizedPhone = to.startsWith('+') ? to : `+${to}`;

    // Send the SMS message
    const message = await client.messages.create({
      body,
      from: TWILIO_PHONE_NUMBER,
      to: normalizedPhone,
    });

    return new Response(
      JSON.stringify({
        success: true,
        messageId: message.sid,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error sending SMS:', error);

    return new Response(
      JSON.stringify({
        error: error.message || 'Failed to send SMS',
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});