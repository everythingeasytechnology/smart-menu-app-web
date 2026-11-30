import { QueryClient } from "@tanstack/react-query";
import { Outlet, createRootRouteWithContext } from "@tanstack/react-router";
import { ConfigProvider } from "antd";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
});

function RootComponent() {
  return (
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#1ba672",
            fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
            borderRadius: 12,
          },
        }}
      >
        <div className="mobile-shell min-h-screen bg-page shadow-[0_0_40px_rgba(0,0,0,0.12)]">
          <Outlet />
        </div>
      </ConfigProvider>
  );
}
