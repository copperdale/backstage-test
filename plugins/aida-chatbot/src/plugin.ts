import {
  createPlugin,
  createRoutableExtension,
} from '@backstage/core-plugin-api';

import { rootRouteRef } from './routes';

export const aidaChatbotPlugin = createPlugin({
  id: 'aida-chatbot',
  routes: {
    root: rootRouteRef,
  },
});

export const AidaChatbotPage = aidaChatbotPlugin.provide(
  createRoutableExtension({
    name: 'AidaChatbotPage',
    component: () =>
      import('./components/ExampleComponent').then(m => m.ExampleComponent),
    mountPoint: rootRouteRef,
  }),
);
