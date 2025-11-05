-- Supabase schema for maxtech project
-- Run in your Supabase SQL editor

create extension if not exists pgcrypto;

create table if not exists public.clientes (
  id uuid primary key default gen_random_uuid(),
  nome text,
  whatsapp text,
  email text,
  created_at timestamp with time zone not null default timezone('utc'::text, now())
);

create table if not exists public.pedidos (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid references public.clientes(id),
  material text,
  formato text,
  quantidade integer,
  frete_servico text,
  frete_valor numeric,
  total numeric,
  status text,
  tracking_code text,
  created_at timestamp with time zone not null default timezone('utc'::text, now())
);

create table if not exists public.arquivos (
  id uuid primary key default gen_random_uuid(),
  pedido_id uuid references public.pedidos(id),
  file_url text,
  created_at timestamp with time zone not null default timezone('utc'::text, now())
);

-- Public storage bucket for logos
insert into storage.buckets (id, name, public)
values ('logos', 'logos', true)
on conflict (id) do nothing;
