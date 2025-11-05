"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Frete = { servico: string; preco: number; prazo: number; destaque?: string };

export default function PersonalizarPage() {
  const router = useRouter();
  const [quantidade, setQuantidade] = React.useState<number | "">("");
  const [logo, setLogo] = React.useState<File | null>(null);
  const [cep, setCep] = React.useState<string>("");
  const [fretes, setFretes] = React.useState<Frete[]>([]);
  const [freteEscolhido, setFreteEscolhido] = React.useState<{ servico: string; preco: number } | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);
  const [pedidoBadge, setPedidoBadge] = React.useState<string | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const unitPrice = Number(process.env.NEXT_PUBLIC_UNIT_PRICE || 1);

  function fileToDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error("Falha ao ler arquivo"));
      reader.readAsDataURL(file);
    });
  }

  async function calcularFrete() {
    setErrorMsg(null);
    const qtd = typeof quantidade === "string" ? parseInt(quantidade || "0", 10) : quantidade;
    if (!qtd || Number.isNaN(qtd) || qtd < 50) return setErrorMsg("Quantidade mínima: 50.");
    if (!cep || cep.replace(/\D/g, "").length < 8) return setErrorMsg("CEP inválido.");
    const res = await fetch("/api/frete/cotacao", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cepDestino: cep, quantidade: qtd }),
    });
    const json = await res.json();
    if (!res.ok) return setErrorMsg(json.error || "Falha ao cotar frete");
    setFretes(json);
  }

  function loadMercadoPago(): Promise<void> {
    return new Promise((resolve, reject) => {
      if ((window as any).MercadoPago) return resolve();
      const s = document.createElement("script");
      s.src = "https://sdk.mercadopago.com/js/v2";
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Falha ao carregar SDK Mercado Pago"));
      document.body.appendChild(s);
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (!logo) return setErrorMsg("Envie um arquivo de logo (PNG/JPG/SVG).");
    if (logo && !logo.type.startsWith("image/")) return setErrorMsg("Arquivo inválido. Envie PNG, JPG ou SVG.");
    const qtd = typeof quantidade === "string" ? parseInt(quantidade || "0", 10) : quantidade;
    if (!qtd || Number.isNaN(qtd) || qtd < 50) return setErrorMsg("Quantidade inválida. Mínimo de 50 unidades.");
    if (!cep || cep.replace(/\D/g, "").length < 8) return setErrorMsg("Informe um CEP válido.");
    if (!freteEscolhido) return setErrorMsg("Escolha uma opção de frete.");

    setIsSubmitting(true);
    try {
      // Inicia fluxo de pagamento e cria pedido pendente
      const payRes = await fetch("/api/pagamento/criar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quantidade: qtd,
          freteEscolhido: freteEscolhido.servico,
          valorFrete: freteEscolhido.preco,
        }),
      });
      const payJson = await payRes.json();
      if (!payRes.ok || !payJson.preference_id || !payJson.pedidoId) {
        throw new Error(payJson.error || "Falha ao iniciar pagamento");
      }
      setPedidoBadge(payJson.pedidoId);

      // Renderiza Checkout Bricks
      await loadMercadoPago();
      const mp = new (window as any).MercadoPago(process.env.NEXT_PUBLIC_MP_PUBLIC_KEY, { locale: "pt-BR" });
      const bricksBuilder = mp.bricks();
      await bricksBuilder.create("payment", "paymentBrick_container", {
        initialization: { preferenceId: payJson.preference_id },
        customization: { visual: { style: { theme: "default" } } },
        callbacks: {
          onReady: () => {},
          onSubmit: () => {},
          onError: () => {},
        },
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erro desconhecido";
      setErrorMsg(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="container mx-auto max-w-3xl p-6">
      <Card>
        <CardHeader>
          <CardTitle>Finalizar pedido</CardTitle>
          <CardDescription>Preencha os dados e envie sua logo.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div>
              <Badge>R$ 1,00 / unidade • Pedido mínimo: 50</Badge>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="quantidade">Quantidade</Label>
              <Input
                id="quantidade"
                type="number"
                min={50}
                value={quantidade}
                onChange={(e) => setQuantidade(e.target.value === "" ? "" : Number(e.target.value))}
                placeholder="Ex.: 100"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="cep">CEP</Label>
              <div className="flex gap-2">
                <Input id="cep" value={cep} onChange={(e) => setCep(e.target.value)} placeholder="Ex.: 74000-000" />
                <Button type="button" onClick={calcularFrete} disabled={isSubmitting}>
                  Calcular frete
                </Button>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="logo">Logo (PNG, JPG, SVG)</Label>
              <Input id="logo" type="file" accept="image/*" onChange={(e) => setLogo(e.target.files?.[0] ?? null)} />
            </div>

            {fretes?.length > 0 && (
              <div className="space-y-2">
                <Label>Opções de frete</Label>
                <div className="grid gap-2">
                  {fretes.map((f, idx) => (
                    <label key={idx} className="flex items-center justify-between rounded-md border p-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="frete"
                          onChange={() => setFreteEscolhido({ servico: f.servico, preco: f.preco })}
                        />
                        <span className="font-medium">{f.servico}</span>
                        {f.destaque && <Badge variant="secondary">{f.destaque}</Badge>}
                      </div>
                      <div className="text-sm text-muted-foreground">R$ {f.preco.toFixed(2)} • {f.prazo} dias</div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {freteEscolhido && (
              <div className="text-sm">
                Total: <span className="font-semibold">R$ {(Number(quantidade || 0) * unitPrice + freteEscolhido.preco).toFixed(2)}</span>
              </div>
            )}

            {errorMsg && <p className="text-sm text-destructive">{errorMsg}</p>}
          </CardContent>
          <CardFooter className="flex items-center gap-3">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Enviando..." : "Finalizar e Pagar"}
            </Button>
            {pedidoBadge && <Badge variant="secondary">✅ Pedido criado! Código: {pedidoBadge}</Badge>}
            <a
              className="text-sm text-muted-foreground underline-offset-4 hover:underline"
              href="https://wa.me/5562993590503"
              target="_blank"
              rel="noopener noreferrer"
            >
              Precisa de ajuda? Chamar no WhatsApp
            </a>
          </CardFooter>
          <div id="paymentBrick_container" className="p-4" />
        </form>
      </Card>
    </div>
  );
}

