import { NextRequest, NextResponse } from "next/server";
import { saveOrderToDB, uploadLogoToStorage } from "@/lib/supabase-utils";

export const runtime = "nodejs";

type Body = {
  material?: string | null;
  formato?: string | null;
  quantidade?: number | null;
  logoFile?:
    | {
        name?: string;
        type?: string;
        base64: string; // base64 or data URL
      }
    | null;
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Body;

    const pedidoId = await saveOrderToDB({
      material: body.material ?? null,
      formato: body.formato ?? null,
      quantidade: body.quantidade ?? null,
    });

    let fileUrl: string | null = null;
    if (body.logoFile?.base64) {
      const uploaded = await uploadLogoToStorage(
        {
          base64: body.logoFile.base64,
          name: body.logoFile.name,
          type: body.logoFile.type,
        },
        pedidoId
      );
      fileUrl = uploaded.fileUrl;
    }

    return NextResponse.json({ ok: true, pedidoId, fileUrl });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro desconhecido";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
