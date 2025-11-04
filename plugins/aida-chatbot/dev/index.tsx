import { createDevApp } from '@backstage/dev-utils';
import { aidaChatbotPlugin, AidaChatbotPage } from '../src/plugin';

createDevApp()
  .registerPlugin(aidaChatbotPlugin)
  .addPage({
    element: <AidaChatbotPage />,
    title: 'Root Page',
    path: '/aida-chatbot',
  })
  .render();
