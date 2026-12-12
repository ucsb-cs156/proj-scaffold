import "bootstrap/dist/css/bootstrap.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router";
import { setupWorker } from "msw/browser";
import { mswLoader } from "msw-storybook-addon/csf3";

// msw-storybook-addon 3: the loader creates and starts the MSW worker itself
// (the separate initialize() call from v2 no longer exists).
// Its address is relative, because on GitHub Pages the Storybook is in a subfolder of the
// site. By default it is loaded from the root of the site, and then no story works there.
export const loaders = [
  mswLoader(async () => {
    const worker = setupWorker();
    await worker.start({
      onUnhandledRequest: "bypass",
      serviceWorker: { url: "./mockServiceWorker.js" },
    });
    return worker;
  }),
];

const queryClient = new QueryClient();

const preview = {
  parameters: {
    layout: "fullscreen",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={["/"]}>
          <Story />
        </MemoryRouter>
      </QueryClientProvider>
    ),
  ],
};

export default preview;
