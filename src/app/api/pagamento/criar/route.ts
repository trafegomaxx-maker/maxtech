import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export const runtime = "nodejs";

type Body = {
  quantidade: number;
  freteEscolhido: string;
  valorFrete: number;
};

export async function POST(req: NextRequest) {
  try {
    const { quantidade, freteEscolhido, valorFrete } = (await req.json()) as Body;
    if (!quantidade || !freteEscolhido || typeof valorFrete !== "number")
      return NextResponse.json({ error: "Parâmetros inválidos" }, { status: 400 });

    const unitPrice = Number(process.env.NEXT_PUBLIC_UNIT_PRICE || 1);
    const total = quantidade * unitPrice + valorFrete;

    // Cria pedido pendente
    const { data: pedido, error } = await supabase
      .from("pedidos")
      .insert({
        quantidade,
        material: "MDF CRU 3MM",
        formato: "4CM",
        frete_servico: freteEscolhido,
        frete_valor: valorFrete,
        total,
        status: "aguardando_pagamento",
      })
      .select("id")
      .single();

    if (error) throw new Error(error.message);

    // Cria preferência no Mercado Pago
    const accessToken = process.env.MP_ACCESS_TOKEN as string;
    if (!accessToken) throw new Error("MP_ACCESS_TOKEN não configurado");

    const preferenceRes = await fetch("https://api.mercadopago.com/checkout/preferences", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        items: [
          {
            title: "Chaveiros personalizados MDF 3mm",
            quantity: quantidade,
            unit_price: unitPrice,
            currency_id: "BRL",
          },
        ],
        shipments: {
          cost: valorFrete,
          mode: "not_specified",
        },
        external_reference: pedido.id,
        metadata: { pedidoId: pedido.id },
      }),
    });

    if (!preferenceRes.ok) {
      const t = await preferenceRes.text();
      throw new Error(`Erro ao criar preferência: ${t}`);
    }
    const pref = (await preferenceRes.json()) as any;

    return NextResponse.json({ preference_id: pref.id, pedidoId: pedido.id, total });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Erro desconhecido";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

