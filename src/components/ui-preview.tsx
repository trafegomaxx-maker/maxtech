"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function UiPreview() {
  const [loading, setLoading] = React.useState(false);
  return (
    <div className="container mx-auto max-w-3xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">shadcn/ui Preview</h1>
      <p className="text-muted-foreground">
        Componentes básicos prontos para uso com Tailwind v4.
      </p>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Button</h2>
        <div className="flex flex-wrap gap-2">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" aria-label="icon button">
            ☺
          </Button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Badge</h2>
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Card + Form</h2>
        <Card>
          <CardHeader>
            <CardTitle>Contato</CardTitle>
            <CardDescription>Exemplo de formulário dentro do Card</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nome</Label>
              <Input id="name" placeholder="Seu nome" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="voce@exemplo.com" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="msg">Mensagem</Label>
              <Textarea id="msg" placeholder="Escreva aqui..." />
            </div>
          </CardContent>
          <CardFooter className="justify-end gap-2">
            <Button variant="secondary" type="reset">Cancelar</Button>
            <Button onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1200); }}>
              {loading ? "Enviando..." : "Enviar"}
            </Button>
          </CardFooter>
        </Card>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Skeleton</h2>
        <div className="grid grid-cols-3 gap-4">
          <Skeleton className="h-6" />
          <Skeleton className="h-6" />
          <Skeleton className="h-6" />
        </div>
      </section>
    </div>
  );
}
