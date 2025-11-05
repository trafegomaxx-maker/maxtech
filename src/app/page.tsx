import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Package, ShieldCheck, ShoppingCart } from "lucide-react";
import { OrderCounter } from "@/components/ui/OrderCounter";
import PriceBadge from "@/components/ui/PriceBadge";

export default function Home() {
  return (
    <div className="space-y-14">
      {/* HERO */}
      <section className="text-center space-y-4 pt-2">
        <div className="flex flex-col items-center">
          <OrderCounter className="mb-2 text-xs sm:text-sm font-semibold text-foreground/80" />
        </div>
        <div className="mx-auto max-w-[800px] space-y-3">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Chaveiros personalizados em MDF 3mm por R$ 1,00
          </h1>
          <p className="text-muted-foreground text-lg">
            A partir de 50 unidades. Corte a laser, entrega para todo o Brasil.
          </p>
          <div className="flex items-center justify-center">
            <PriceBadge />
          </div>
        </div>
        <div className="flex items-center justify-center gap-3">
          <Button
            asChild
            className="bg-emerald-600 hover:bg-emerald-600/90 text-white shadow-md hover:shadow-lg transition transform-gpu hover:scale-[1.02]"
          >
            <Link href="/personalizar">FAZER PEDIDO AGORA</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="https://wa.me/5562993590503" target="_blank" rel="noopener noreferrer">
              Tirar dúvidas no WhatsApp
            </Link>
          </Button>
        </div>
      </section>

      {/* PROVAS/SELOS */}
      <section className="flex flex-wrap items-center justify-center gap-3 text-sm">
        <Badge variant="secondary">MDF 3mm</Badge>
        <Badge variant="secondary">4 cm</Badge>
        <Badge variant="secondary">Corte a laser</Badge>
        <Badge variant="secondary">Frete nacional</Badge>
        <Badge variant="secondary">Produção rápida</Badge>
      </section>

      {/* SEÇÃO OFERTA */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle>Oferta</CardTitle>
            <CardDescription>
              Condições especiais para seu primeiro pedido
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div>✅ A partir de 50 unidades</div>
            <div>✅ Apenas R$ 1,00 cada</div>
            <div>✅ Corte a laser em MDF 3mm</div>
            <div>✅ Produção rápida e envio nacional</div>
            <div className="pt-2">
              <Button asChild>
                <Link href="/personalizar">FAZER PEDIDO AGORA</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* SELO DE CONFIANÇA */}
      <section>
        <Card className="border-emerald-200/40 bg-emerald-50/40 dark:bg-emerald-950/10">
          <CardContent className="flex items-center gap-3 p-4 sm:p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-emerald-600 text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="text-left">
              <div className="font-medium">Compra segura via Mercado Pago</div>
              <div className="text-sm text-muted-foreground">Pagamento protegido • Envio garantido</div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* COMO FUNCIONA */}
      <section className="grid gap-6 sm:grid-cols-3">
        {[
          { icon: ShoppingCart, title: "1. Faça o pedido", desc: "Informe quantidade e envie sua logo." },
          { icon: CheckCircle2, title: "2. Aprove a arte", desc: "Você valida o layout antes da produção." },
          { icon: Package, title: "3. Produção e envio", desc: "Produzimos rápido e enviamos para todo o Brasil." },
        ].map((step) => (
          <Card key={step.title}>
            <CardHeader className="space-y-2">
              <div className="h-10 w-10 rounded-md bg-accent text-accent-foreground flex items-center justify-center">
                <step.icon className="h-5 w-5" />
              </div>
              <CardTitle className="text-base">{step.title}</CardTitle>
              <CardDescription>{step.desc}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      {/* SOBRE A EMPRESA */}
      <section className="text-center space-y-2">
        <p className="text-sm text-muted-foreground">MAX TECH é um negócio independente • Produção própria (sem CNPJ)</p>
        <p className="text-sm text-muted-foreground">Especializados em corte a laser. Produção rápida e sem burocracia.</p>
      </section>

      {/* CTA FINAL */}
      <section className="text-center space-y-4">
        <h2 className="text-2xl font-semibold">Pronto para personalizar seus chaveiros?</h2>
        <Button asChild>
          <Link href="/personalizar">Personalizar agora</Link>
        </Button>
      </section>
    </div>
  );
}
