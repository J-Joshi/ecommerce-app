import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Create Supabase client with service role for bypassing RLS
    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Create client for auth
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? ""
    );

    // Get the user from the request
    const authHeader = req.headers.get("Authorization")!;
    const token = authHeader.replace("Bearer ", "");
    const { data } = await supabaseClient.auth.getUser(token);
    const user = data.user;

    if (!user) {
      throw new Error("User not authenticated");
    }

    const { orderId, reason, description } = await req.json();

    if (!orderId || !reason) {
      throw new Error("Order ID and reason are required");
    }

    // Verify the order belongs to the user and is eligible for return
    const { data: order, error: orderError } = await supabaseAdmin
      .from('orders')
      .select('id, status, user_id, created_at')
      .eq('id', orderId)
      .eq('user_id', user.id)
      .single();

    if (orderError || !order) {
      throw new Error("Order not found or not accessible");
    }

    if (order.status !== 'delivered') {
      throw new Error("Only delivered orders can be returned");
    }

    // Check if order is within return window (30 days)
    const orderDate = new Date(order.created_at);
    const now = new Date();
    const daysDiff = Math.floor((now.getTime() - orderDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysDiff > 30) {
      throw new Error("Return window has expired. Returns must be requested within 30 days of delivery.");
    }

    // Check if return request already exists
    const { data: existingReturn, error: existingReturnError } = await supabaseAdmin
      .from('returns')
      .select('id')
      .eq('order_id', orderId)
      .single();

    if (existingReturn) {
      throw new Error("A return request already exists for this order");
    }

    // Create return request
    const { data: returnRequest, error: returnError } = await supabaseAdmin
      .from('returns')
      .insert({
        order_id: orderId,
        user_id: user.id,
        reason,
        description: description || null,
        status: 'pending'
      })
      .select()
      .single();

    if (returnError) throw returnError;

    console.log(`Return request created: ${returnRequest.id} for order: ${orderId}`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        return_request: {
          id: returnRequest.id,
          status: returnRequest.status,
          reason: returnRequest.reason,
          created_at: returnRequest.created_at
        }
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Return request error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});