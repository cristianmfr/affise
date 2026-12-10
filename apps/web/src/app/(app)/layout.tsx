import { SidebarLayout } from "@/components/layout/sidebar-layout";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return <SidebarLayout>{children}</SidebarLayout>;
}
