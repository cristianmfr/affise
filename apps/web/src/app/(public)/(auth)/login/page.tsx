"use client";

import { Button, Separator } from "@heroui/react";
import Image from "next/image";

import { LoginForm } from "@/components/forms/login-form";
import { Logo } from "@/components/logo";

export default function Login() {
  return (
    <div className="flex h-full w-full flex-1 flex-col items-center justify-center">
      <div className="flex w-full max-w-[330px] flex-col items-center gap-4">
        <div className="bg-accent flex size-18 items-center justify-center rounded-full">
          <Logo className="fill-accent-foreground size-16" />
        </div>
        <div className="my-2 flex flex-col items-center justify-center">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-semibold select-none">
              Boas vindas ao Affise
            </h1>
          </div>
          <p className="text-muted text-sm font-light select-none">
            Sua contabilidade pessoal descomplicada
          </p>
        </div>

        <Button type="button" variant="tertiary" fullWidth>
          <Image
            src="/google.svg"
            alt="Google"
            width={512}
            height={512}
            className="size-4.5"
          />
          Entrar com Google
        </Button>

        <div className="relative flex w-full items-center justify-center py-2">
          <span className="text-muted/80 bg-background absolute px-2 text-[10px] font-medium uppercase select-none">
            Ou entre com seu e-mail
          </span>
          <Separator />
        </div>

        <LoginForm />
      </div>
    </div>
  );
}
