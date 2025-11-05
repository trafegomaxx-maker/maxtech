import Link from "next/link";
import { supabase } from "@/lib/supabase";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

type PageProps = {
  params: { id: string };
};

function statusToVariant(
  status: string | null | undefined
): "default" | "secondary" | "destructive" | "outline" {
  const s = (status || "pendente").toLowerCase();
  if (s === "concluido" || s === "concluído" || s === "aprovado")
    return "secondary";
  if (s === "cancelado" || s === "erro") return "destructive";
  if (s === "em_andamento" || s === "processando") return "default";
  return "outline"; // pendente
}

export default async function PedidoPage({ params }: PageProps) {
  const id = params.id;

  const { data: pedido, error: pedidoError } = await supabase
    .from("pedidos")
    .select("id, material, formato, quantidade, frete_servico, frete_valor, total, status, tracking_code, created_at")
    .eq("id", id)
    .single();

  const { data: arquivo } = await supabase
    .from("arquivos")
    .select("file_url, created_at")
    .eq("pedido_id", id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const status: string = (pedido as any)?.status || "pendente";

  return (
    <div className="container mx-auto max-w-3xl p-6">
      <Card>
        <CardHeader>
          <CardTitle>Confirmação do Pedido</CardTitle>
          <CardDescription>
            Resumo do seu pedido e arquivos enviados.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {pedidoError || !pedido ? (
            <p className="text-destructive">Pedido não encontrado.</p>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">Código do pedido</div>
                <div className="font-mono text-sm">{pedido.id}</div>
              </div>
              {pedido.tracking_code ? (
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">Rastreio</div>
                  <div className="font-medium">{pedido.tracking_code}</div>
                </div>
              ) : null}
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">Material</div>
                <div className="font-medium">{pedido.material ?? "—"}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">Tamanho</div>
                <div className="font-medium">{pedido.formato ?? "—"}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">Quantidade</div>
                <div className="font-medium">{pedido.quantidade ?? "—"}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">Frete</div>
                <div className="font-medium">{pedido.frete_servico ?? "—"} {pedido.frete_valor ? `• R$ ${Number(pedido.frete_valor).toFixed(2)}` : ""}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">Total</div>
                <div className="font-semibold">{pedido.total ? `R$ ${Number(pedido.total).toFixed(2)}` : "—"}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">Status</div>
                <Badge variant={statusToVariant(status)}>{status}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">Criado em</div>
                <div className="font-medium">
                  {pedido.created_at
                    ? new Date(pedido.created_at).toLocaleString()
                    : "—"}
                </div>
              </div>

              {arquivo?.file_url ? (
                <div className="pt-4">
                  <div className="mb-2 text-sm text-muted-foreground">
                    Logo enviada
                  </div>
                  <Card>
                    <CardContent className="p-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={arquivo.file_url}
                        alt="Logo enviada"
                        className="h-auto max-h-64 w-auto max-w-full"
                      />
                    </CardContent>
                  </Card>
                </div>
              ) : null}
            </div>
          )}
        </CardContent>
        <CardFooter className="flex flex-wrap gap-2">
          {status === "aguardando_aprovacao_da_logo" && (
            <Link
              href={`https://wa.me/5562993590503?text=${encodeURIComponent(
                `Olá fiz meu pedido #${id} no site e quero aprovar minha logomarca`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="secondary">Enviar logo via WhatsApp</Button>
            </Link>
          )}
          <Link href="/personalizar">
            <Button>CRIAR OUTRO PEDIDO</Button>
          </Link>
          <Link href="/">
            <Button variant="secondary">VOLTAR AO INÍCIO</Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
