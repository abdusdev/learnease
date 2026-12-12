import { tokens } from '../app/theme.js';
export const clerkAppearance = {
  variables: { colorPrimary: tokens.accent, colorBackground: tokens.surface, colorText: tokens.ink, colorTextSecondary: tokens.muted, colorTextOnPrimaryBackground: tokens.surface, colorInputBackground: tokens.surface, colorInputText: tokens.ink, colorDanger: tokens.danger, borderRadius: tokens.radius.sm, fontFamily: tokens.font, fontSize: '1rem' },
  elements: { card: { boxShadow: 'none', border: `1px solid ${tokens.border}` }, formButtonPrimary: { minHeight: 44 }, formFieldInput: { minHeight: 44 }, userButtonTrigger: { minHeight: 44, minWidth: 44 }, userButtonPopoverActionButton: { minHeight: 44 }, footerActionLink: { minHeight: 44, display: 'inline-flex', alignItems: 'center' } },
};