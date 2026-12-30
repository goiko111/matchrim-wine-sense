import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { createAsk211 } from '../_shared/winerim-ask211.ts';

const WINERIM_API_URL = Deno.env.get('WINERIM_API_URL') ?? 'https://app.winerim.com';
const askWinerim = createAsk211({ readKey: () => Deno.env.get('MATCHRIM_GOIKO_KEY') });

const isInt = (v: string | null) => v !== null && /^-?\d+$/.test(v);

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const sp = url.searchParams;

    const required = ['power', 'acidity', 'sweetness', 'tannin', 'fruity'];
    for (const k of required) {
      if (!isInt(sp.get(k))) {
        return new Response(
          JSON.stringify({ error: `Invalid or missing param: ${k}` }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    }

    const upstream = new URL(`${WINERIM_API_URL.replace(/\/$/, '')}/api/v1/matchrim/recommendations`);
    for (const k of required) upstream.searchParams.set(k, sp.get(k)!);

    const matchrimCode = sp.get('matchrimCode');
    if (matchrimCode) upstream.searchParams.set('matchrimCode', matchrimCode);
    const restaurantUuid = sp.get('restaurantUuid');
    if (restaurantUuid) upstream.searchParams.set('restaurantUuid', restaurantUuid);

    const upstreamRes = await askWinerim(upstream.toString(), {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    const bodyText = await upstreamRes.text();

    return new Response(bodyText, {
      status: upstreamRes.status,
      headers: {
        ...corsHeaders,
        'Content-Type': upstreamRes.headers.get('content-type') ?? 'application/json',
      },
    });
  } catch (err) {
    console.error('[matchrim-recommendations] upstream error', err);
    return new Response(
      JSON.stringify({ error: 'Upstream request failed', detail: (err as Error).message }),
      { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
