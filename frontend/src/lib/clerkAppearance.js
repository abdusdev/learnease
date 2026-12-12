import { tokens } from '../app/theme.js';
export const clerkAppearance = {
  layout: { socialButtonsVariant: 'blockButton', socialButtonsPlacement: 'bottom' },
  variables: { colorPrimary: tokens.accent, colorBackground: tokens.surface, colorText: tokens.ink, colorTextSecondary: tokens.muted, colorTextOnPrimaryBackground: tokens.surface, colorInputBackground: tokens.surface, colorInputText: tokens.ink, colorDanger: tokens.danger, borderRadius: tokens.radius.sm, fontFamily: tokens.font, fontSize: '1rem' },
  elements: { rootBox: { width: '100%', maxWidth: '100%' }, cardBox: { width: '100%', boxShadow: 'none', borderRadius: tokens.radius.md }, card: { boxShadow: 'none', border: `1px solid ${tokens.border}` }, formButtonPrimary: { minHeight: 44, background: tokens.accent, backgroundImage: 'none', boxShadow: 'none' }, socialButtonsBlockButton: { minHeight: 44, boxShadow: 'none' }, socialButtonsIconButton: { minHeight: 44, minWidth: 44 }, formFieldInput: { minHeight: 44 }, userButtonTrigger: { minHeight: 44, minWidth: 44 }, userButtonPopoverActionButton: { minHeight: 44 }, footerActionLink: { minHeight: 44, display: 'inline-flex', alignItems: 'center' } },
};
export const clerkLocalization = {
  signIn: { start: { title: 'Sign in to LearnEase', titleCombined: 'Sign in to LearnEase', subtitle: 'Welcome back. Continue your learning.', subtitleCombined: 'Welcome back. Continue your learning.' } },
  signUp: { start: { title: 'Create your LearnEase account', titleCombined: 'Create your LearnEase account', subtitle: 'Start a new learning path.', subtitleCombined: 'Start a new learning path.' } },
};
