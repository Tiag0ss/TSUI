import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider, ToastProvider } from '@tiag0ss/tsui';
import '../../src/styles/tokens.css';
import '../../src/styles/palettes.css';
import '../../src/styles/base.css';
import '../../src/styles/components.css';
import '../../src/styles/extras.css';
import '../../src/styles/widgets.css';
import '../../src/styles/advanced.css';
import '../../src/styles/rtl.css';
import './template.css';

export function mountTemplate(app: ReactNode) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <ThemeProvider>
        <ToastProvider>
          <div className="tsui-root tpl-app">{app}</div>
        </ToastProvider>
      </ThemeProvider>
    </StrictMode>,
  );
}
