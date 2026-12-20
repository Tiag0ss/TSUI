import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/styles/tokens.css';
import '../src/styles/palettes.css';
import '../src/styles/base.css';
import '../src/styles/components.css';
import '../src/styles/extras.css';
import '../src/styles/widgets.css';
import '../src/styles/advanced.css';
import '../src/styles/markdown.css';
import '../src/styles/rtl.css';
import 'highlight.js/styles/github-dark.css';
import 'katex/dist/katex.min.css';
import './playground.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
