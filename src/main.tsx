import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { ApiProvider } from './contexts/ApiContext.tsx';
import { ChatProvider } from './contexts/ChatContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ApiProvider>
      <ChatProvider>
        <App />
      </ChatProvider>
    </ApiProvider>
  </StrictMode>,
);
