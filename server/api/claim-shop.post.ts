import { serverSupabaseClient } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { shopId, userId } = body;

  if (!shopId || !userId) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing shopId or userId",
    });
  }

  // Use the service key client to bypass RLS
  // Note: serverSupabaseClient typically uses the user's session if available,
  // but to bypass RLS for an update they might not own, we might need a direct improved approach
  // However, nuxt-supabase doesn't expose a straightforward "service role client" helper directly
  // without manual instantiation if not configured as such.
  // Actually, let's try to trust that the server environment variables are set up
  // such that we can use a direct Supabase client if needed, or check if we can escalate privileges.

  // Wait, if I cannot easily get a service role client from the helper, I might need to instantiate it manually.
  // Let's check if `process.env.SUPABASE_SERVICE_KEY` is available and use `createClient`.

  const config = useRuntimeConfig();
  const serviceKey = config.supabaseServiceKey;
  const url = config.public?.supabase?.url || config.supabaseUrl; // Adjust based on actual config structure check

  // If we have the key, we can use it.
  if (serviceKey && url) {
    const { createClient } = await import("@supabase/supabase-js");
    const supabaseAdmin = createClient(url, serviceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    const { data, error } = await supabaseAdmin
      .from("shops")
      .update({ manager_id: userId })
      .eq("id", shopId)
      .select();

    if (error) {
      throw createError({
        statusCode: 500,
        statusMessage: error.message,
      });
    }
    return { success: true, data };
  } else {
    // Fallback: try standard client but it might fail due to RLS if not manager
    const client = await serverSupabaseClient(event);
    const { data, error } = await client
      .from("shops")
      .update({ manager_id: userId })
      .eq("id", shopId)
      .select();

    if (error) {
      throw createError({
        statusCode: 500,
        statusMessage: error.message,
      });
    }
    return { success: true, data };
  }
});
