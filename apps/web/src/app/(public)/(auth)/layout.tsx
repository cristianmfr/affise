interface LayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <div className="bg-background grid h-dvh w-full grid-cols-12">
      <div className="col-span-7 mx-auto h-full w-full">
        <div className="bg-accent h-full w-full" />
      </div>
      <div className="col-span-5 mx-auto h-full w-full">{children}</div>
    </div>
  );
}

export default Layout;
