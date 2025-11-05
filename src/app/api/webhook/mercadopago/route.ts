import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const paymentId = body?.data?.id || body?.data?.payment?.id || body?.id || body?.resource?.id;
    if (!paymentId) return NextResponse.json({}, { status: 200 });

    const res = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, {
      headers: { Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}` },
    });
    if (!res.ok) return NextResponse.json({}, { status: 200 });
    const payment = await res.json();

    if (payment?.status === "approved") {
      const pedidoId = payment?.metadata?.pedidoId || payment?.external_reference;
      if (pedidoId) {
        await supabase
          .from("pedidos")
          .update({ status: "aguardando_aprovacao_da_logo" })
          .eq("id", pedidoId);
      }
    }
    return NextResponse.json({}, { status: 200 });
  } catch {
    return NextResponse.json({}, { status: 200 });
  }
}

