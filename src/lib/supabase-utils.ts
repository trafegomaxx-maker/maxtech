import { supabase } from "@/lib/supabase";

export type SaveOrderInput = {
  clienteId?: string | null;
  material?: string | null;
  formato?: string | null;
  quantidade?: number | null;
};

export async function saveOrderToDB(data: SaveOrderInput): Promise<string> {
  const { data: inserted, error } = await supabase
    .from("pedidos")
    .insert({
      cliente_id: data.clienteId ?? null,
      material: data.material ?? null,
      formato: data.formato ?? null,
      quantidade: data.quantidade ?? null,
    })
    .select("id")
    .single();

  if (error) throw new Error(`Erro ao salvar pedido: ${error.message}`);
  return inserted.id;
}

export type UploadInput =
  | Blob
  | ArrayBuffer
  | Uint8Array
  | {
      name?: string
      type?: string
      base64: string // supports raw base64 or data URL
    };

export async function uploadLogoToStorage(
  file: UploadInput,
  pedidoId: string
) {
  const path = buildStoragePath(
    pedidoId,
    typeof file === "object" &&
      !(file instanceof Blob) &&
      !(file instanceof ArrayBuffer) &&
      !(file instanceof Uint8Array)
      ? file.name
      : undefined
  );
  const body = await toBlob(file);

  const { error: uploadError } = await supabase.storage
    .from("logos")
    .upload(path, body, {
      cacheControl: "3600",
      upsert: true,
    });
  if (uploadError)
    throw new Error(`Erro ao fazer upload do logo: ${uploadError.message}`);

  const { data: pub } = supabase.storage.from("logos").getPublicUrl(path);
  const fileUrl = pub.publicUrl;

  const { error: insertError } = await supabase
    .from("arquivos")
    .insert({
      pedido_id: pedidoId,
      file_url: fileUrl,
      created_at: new Date().toISOString(),
    })
    .select("id")
    .single();
  if (insertError)
    throw new Error(
      `Erro ao salvar registro do arquivo: ${insertError.message}`
    );

  return { path, fileUrl };
}

function buildStoragePath(pedidoId: string, name?: string) {
  const stamp = Date.now();
  const safeName = (name ?? "logo.png").replace(/[^a-zA-Z0-9_.-]+/g, "-");
  return `${pedidoId}/${stamp}-${safeName}`;
}

async function toBlob(input: UploadInput): Promise<Blob> {
  if (input instanceof Blob) return input;
  if (input instanceof Uint8Array) return new Blob([input]);
  if (input instanceof ArrayBuffer) return new Blob([input]);
  // object with base64
  const b64 = input.base64.startsWith("data:")
    ? input.base64.split(",", 2)[1] ?? ""
    : input.base64;
  const bin = decodeBase64(b64);
  const type = input.type ?? "image/png";
  return new Blob([bin], { type });
}

function decodeBase64(b64: string): Uint8Array {
  if (typeof atob === "function") {
    const s = atob(b64);
    return Uint8Array.from(s, (c) => c.charCodeAt(0));
  }
  // Node.js
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const buf = Buffer.from(b64, "base64");
  return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
}
