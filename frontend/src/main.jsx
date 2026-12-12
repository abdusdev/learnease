import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';
import App from './app/App.jsx';
import { ClerkProvider } from '@clerk/clerk-react';
import { applyTextSize, readTextSize } from './lib/textSize.js';
import { clerkAppearance } from './lib/clerkAppearance.js';

try { applyTextSize(readTextSize(window.localStorage), document.documentElement); } catch { /* Use browser default if storage is blocked. */ }

createRoot(document.getElementById('root')).render(

    <ClerkProvider publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY} appearance={clerkAppearance}>
        <App />
    </ClerkProvider>
  
)
