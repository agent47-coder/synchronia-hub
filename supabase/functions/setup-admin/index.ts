import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Créer l'utilisateur admin
    const { data: user, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email: 'admin@ana.local',
      password: 'Admin2025!',
      user_metadata: {
        is_admin: true
      },
      email_confirm: true
    })

    if (createError && !createError.message.includes('already registered')) {
      throw createError
    }

    let userId = user?.user?.id

    // Si l'utilisateur existe déjà, récupérer son ID
    if (createError?.message.includes('already registered')) {
      const { data: existingUser } = await supabaseAdmin
        .from('auth.users')
        .select('id')
        .eq('email', 'admin@ana.local')
        .single()
      
      userId = existingUser?.id
    }

    // Mettre à jour la table admin_users
    if (userId) {
      await supabaseAdmin
        .from('admin_users')
        .upsert({
          user_id: userId,
          email: 'admin@ana.local',
          is_admin: true
        }, {
          onConflict: 'email'
        })
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Configuration admin terminée',
        userId: userId
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    )

  } catch (error) {
    return new Response(
      JSON.stringify({ 
        error: error.message,
        success: false 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    )
  }
})