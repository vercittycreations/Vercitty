import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import './styles/index.css';

const root = document.getElementById('root')!;
const app = (
  // Transitions off: Back must render the page before the browser restores its scroll position
  <BrowserRouter useTransitions={false}>
    <App />
  </BrowserRouter>
);

// Built pages arrive with their HTML already in place; the dev server sends an empty root
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
