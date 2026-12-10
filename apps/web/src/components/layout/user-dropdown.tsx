"use client";

import { Avatar, Dropdown, Label, Skeleton } from "@heroui/react";
import { IconLogout, IconSettingsFilled } from "@tabler/icons-react";

import { auth } from "@/services/auth";

export function UserDropdown() {
  const { data, isPending, isRefetching } = auth.useSession();

  if (isPending || isRefetching) {
    return <Skeleton className="size-10 rounded-full" />;
  }

  return (
    <Dropdown>
      <Dropdown.Trigger className="rounded-full">
        <Avatar>
          <Avatar.Image
            alt={data?.user.name ?? ""}
            src={data?.user.image ?? ""}
          />
          <Avatar.Fallback className="select-none">
            {data?.user.name.trim().slice(0, 2).toLocaleUpperCase()}
          </Avatar.Fallback>
        </Avatar>
      </Dropdown.Trigger>
      <Dropdown.Popover>
        <div className="px-3 pt-3 pb-1">
          <div className="flex items-center gap-2">
            <Avatar>
              <Avatar.Image
                alt={data?.user.name ?? ""}
                src={data?.user.image ?? ""}
              />
              <Avatar.Fallback className="select-none">
                {data?.user.name.trim().slice(0, 2).toLocaleUpperCase()}
              </Avatar.Fallback>
            </Avatar>
            <div className="flex flex-col gap-0">
              <p className="text-sm leading-5 font-medium">
                {data?.user.name ?? ""}
              </p>
              <p className="text-muted text-xs leading-none">
                {data?.user.email ?? ""}
              </p>
            </div>
          </div>
        </div>
        <Dropdown.Menu>
          <Dropdown.Item id="settings" textValue="Settings">
            <div className="flex w-full items-center justify-between gap-2">
              <Label>Configurações</Label>
              <IconSettingsFilled className="text-muted size-4.5" />
            </div>
          </Dropdown.Item>
          <Dropdown.Item
            id="logout"
            textValue="Logout"
            variant="danger"
            onClick={() => auth.signOut()}
          >
            <div className="flex w-full items-center justify-between gap-2">
              <Label>Sair</Label>
              <IconLogout className="text-danger size-4.5" />
            </div>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
