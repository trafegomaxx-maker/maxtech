import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

type Body = {
  cepDestino: string;
  quantidade: number;
};

export async function POST(req: NextRequest) {
  try {
    const {
      NEXT_PUBLIC_ORIGIN_CEP,
      NEXT_PUBLIC_UNIT_WEIGHT_GR,
      NEXT_PUBLIC_PACK_WEIGHT_GR,
      NEXT_PUBLIC_PKG_L,
      NEXT_PUBLIC_PKG_W,
      NEXT_PUBLIC_PKG_H,
    } = process.env as Record<string, string>;

    const body = (await req.json()) as Body;
    if (!body?.cepDestino || !body?.quantidade)
      return NextResponse.json({ error: "Parâmetros inválidos" }, { status: 400 });

    const unit = Number(NEXT_PUBLIC_UNIT_WEIGHT_GR || 0);
    const pack = Number(NEXT_PUBLIC_PACK_WEIGHT_GR || 0);
    const peso = body.quantidade * unit + pack; // gramas

    const payload = {
      from: { postal_code: (NEXT_PUBLIC_ORIGIN_CEP || "").replace(/\D/g, "") },
      to: { postal_code: body.cepDestino.replace(/\D/g, "") },
      package: {
        weight: Math.max(1, Math.round(peso)),
        width: Number(NEXT_PUBLIC_PKG_W || 15),
        height: Number(NEXT_PUBLIC_PKG_H || 5),
        length: Number(NEXT_PUBLIC_PKG_L || 20),
      },
      options: {
        own_hand: false,
        receipt: false,
      },
      services: ["correios_pac", "correios_sedex", "jadlog_package", "jadlog_com"]
    };

    const res = await fetch("https://api.superfrete.com.br/shipping/quote", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.SUPERFRETE_API_KEY}`,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json({ error: `Erro SuperFrete: ${text}` }, { status: 500 });
    }

    const data = (await res.json()) as any;
    const offersRaw: Array<any> = Array.isArray(data?.results) ? data.results : [];

    const offers = offersRaw.map((o) => ({
      servico: o?.company?.name || o?.service || "Transporte",
      preco: Number(o?.price) || 0,
      prazo: Number(o?.delivery_time) || Number(o?.delivery_range?.min) || 0,
    }));

    // destaques
    let cheaperIndex = -1;
    let fasterIndex = -1;
    offers.forEach((o, idx) => {
      if (cheaperIndex === -1 || o.preco < offers[cheaperIndex].preco) cheaperIndex = idx;
      if (fasterIndex === -1 || (o.prazo > 0 && o.prazo < offers[fasterIndex].prazo)) fasterIndex = idx;
    });
    const normalized = offers.map((o, idx) => ({
      ...o,
      destaque: idx === cheaperIndex ? "mais barato" : idx === fasterIndex ? "mais rápido" : undefined,
    }));

    return NextResponse.json(normalized);
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Erro desconhecido";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

