"use client";

import { Button } from "@affise/ui/components/button";
import { Input } from "@affise/ui/components/input";
import { Label } from "@affise/ui/components/label";
import { Controller } from "react-hook-form";
import { z } from "zod";

import { useZodForm } from "@/hooks/use-zod-form";
import { auth } from "@/services/auth";

export function LoginForm() {
  const form = useZodForm(
    z.object({
      email: z.email(),
      password: z.string(),
    })
  );

  const onSubmit = form.handleSubmit(async (formValues) => {
    return await auth.signIn.email({
      ...formValues,
      callbackURL: "/",
    });
  });

  return (
    <form onSubmit={onSubmit} className="flex w-full flex-col gap-4">
      <Controller
        control={form.control}
        name="email"
        render={({ field }) => (
          <div className="flex w-full flex-col gap-1">
            <Label
              htmlFor="email"
              className="text-foreground text-sm font-normal select-none"
            >
              E-mail
            </Label>
            <Input
              {...field}
              value={field.value ?? ""}
              type="email"
              placeholder="exemplo@email.com"
              className="h-11 w-full md:h-10"
            />
          </div>
        )}
      />

      <Controller
        control={form.control}
        name="password"
        render={({ field }) => (
          <div className="flex w-full flex-col gap-1">
            <Label
              htmlFor="password"
              className="text-foreground text-sm font-normal select-none"
            >
              Senha
            </Label>
            <Input
              {...field}
              value={field.value ?? ""}
              type="password"
              placeholder="••••••••"
              className="h-11 w-full md:h-10"
            />
          </div>
        )}
      />

      <Button type="submit" size="lg" className="w-full">
        Entrar
      </Button>
    </form>
  );
}
