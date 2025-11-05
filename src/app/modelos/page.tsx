import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const modelos = [
  { nome: "Redondo" },
  { nome: "Quadrado" },
  { nome: "Placa" },
  { nome: "Acrílico" },
  { nome: "Coração" },
  { nome: "Tag" },
];

export default function ModelosPage() {
  return (
    <div className="space-y-8">
      <header className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Modelos</h1>
        <p className="text-muted-foreground">Escolha um modelo e personalize agora.</p>
      </header>
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {modelos.map((m) => (
          <Card key={m.nome}>
            <CardHeader>
              <CardTitle className="text-base">{m.nome}</CardTitle>
              <CardDescription>MDF 3mm • 4 cm • Corte a laser</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/personalizar" className="underline">Personalizar este modelo</Link>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}

