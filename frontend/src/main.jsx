import { MantineProvider } from '@mantine/core';
import { theme, cssVariablesResolver } from './app/theme.js';
import { createRoot } from 'react-dom/client'
import './index.css';
import App from './app/App.jsx';
import { ClerkProvider } from '@clerk/clerk-react';
import { applyTextSize, readTextSize } from './lib/textSize.js';
import { clerkAppearance, clerkLocalization } from './lib/clerkAppearance.js';

try { applyTextSize(readTextSize(window.localStorage), document.documentElement); } catch { /* Use browser default if storage is blocked. */ }

createRoot(document.getElementById('root')).render(

    <MantineProvider theme={theme} cssVariablesResolver={cssVariablesResolver} forceColorScheme="light"><ClerkProvider publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY} appearance={clerkAppearance} localization={clerkLocalization}>
        <App />
    </ClerkProvider></MantineProvider>
  
)
