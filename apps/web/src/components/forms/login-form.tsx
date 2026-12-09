"use client";

import { Button, Input, Label } from "@heroui/react";
import { Controller } from "react-hook-form";
import { z } from "zod";

import { useZodForm } from "@/hooks/use-zod-form";
import { auth } from "@/services/auth";

function LoginForm() {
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
              fullWidth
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

              fullWidth
            />
          </div>
        )}
      />

      <Button type="submit" fullWidth>
        Entrar
      </Button>
    </form>
  );
}

export { LoginForm };
