import { createTheme, Anchor, AppShell, Button, Paper, TextInput, Textarea, NativeSelect, Modal, Drawer, Table, NavLink, ActionIcon, defaultVariantColorsResolver } from '@mantine/core';

export const tokens = {
  canvas: '#F8FAFC', surface: '#FFFFFF', ink: '#111827', muted: '#4B5563', border: '#E5E7EB', accent: '#0F766E', accentHover: '#115E59', accentSoft: '#F0FDFA', danger: '#B91C1C', warning: '#92400E',
  font: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  radius: { sm: '0.375rem', md: '0.625rem', lg: '0.875rem' }, spacing: { xs: '0.5rem', sm: '0.75rem', md: '1rem', lg: '1.5rem', xl: '2rem' },
};
export const theme = createTheme({
  primaryColor: 'brand', primaryShade: 7, white: tokens.surface, black: tokens.ink,
  colors: {
    brand: ['#F0FDFA', '#CCFBF1', '#99F6E4', '#5EEAD4', '#2DD4BF', '#14B8A6', '#0D9488', tokens.accent, tokens.accentHover, '#134E4A'],
    gray: ['#F8FAFC', '#F3F4F6', '#E5E7EB', '#D1D5DB', '#9CA3AF', '#6B7280', '#4B5563', '#374151', '#1F2937', '#111827'],
  },
  fontFamily: tokens.font, headings: { fontFamily: tokens.font, fontWeight: '650', sizes: { h1: { fontSize: '1.75rem', lineHeight: '1.3' }, h2: { fontSize: '1.25rem', lineHeight: '1.4' }, h3: { fontSize: '1rem', lineHeight: '1.5' } } },
  fontSizes: { xs: '0.75rem', sm: '0.875rem', md: '1rem', lg: '1.125rem', xl: '1.25rem' },
  spacing: tokens.spacing, radius: tokens.radius, defaultRadius: 'sm', respectReducedMotion: true,
  variantColorResolver(input) { const result = defaultVariantColorsResolver(input); return input.variant === 'filled' && (!input.color || input.color === 'brand') ? { ...result, background: tokens.accent, hover: tokens.accentHover, color: tokens.surface } : result; },
  components: {
    Anchor: Anchor.extend({ styles: { root: { minHeight: 44, minWidth: 44, maxWidth: '100%', display: 'inline-flex', alignItems: 'center', overflowWrap: 'anywhere' } } }),
    AppShell: AppShell.extend({ styles: { header: { background: tokens.surface }, navbar: { background: tokens.surface }, main: { background: tokens.canvas } } }),
    Button: Button.extend({ defaultProps: { size: 'md' }, styles: { root: { minHeight: 44, minWidth: 44, fontWeight: 600 }, label: { whiteSpace: 'normal', textAlign: 'center' } } }),
    ActionIcon: ActionIcon.extend({ defaultProps: { size: 44, variant: 'subtle' }, styles: { root: { minWidth: 44, minHeight: 44 } } }),
    Paper: Paper.extend({ defaultProps: { withBorder: true, p: 'lg', shadow: 'none' }, styles: { root: { background: tokens.surface, borderColor: tokens.border } } }),
    TextInput: TextInput.extend({ defaultProps: { size: 'md' }, styles: { input: { minHeight: 44 }, label: { marginBottom: 6, fontWeight: 550 } } }),
    Textarea: Textarea.extend({ defaultProps: { size: 'md' }, styles: { label: { marginBottom: 6, fontWeight: 550 } } }),
    NativeSelect: NativeSelect.extend({ defaultProps: { size: 'md' }, styles: { input: { minHeight: 44 }, label: { marginBottom: 6, fontWeight: 550 } } }),
    Modal: Modal.extend({ defaultProps: { centered: true, padding: 'lg', radius: 'md' }, styles: { title: { fontWeight: 650, fontSize: '1.125rem' }, close: { width: 44, height: 44 }, content: { border: `1px solid ${tokens.border}` } } }),
    Drawer: Drawer.extend({ defaultProps: { closeButtonProps: { 'aria-label': 'Close' } }, styles: { close: { width: 44, height: 44 }, body: { padding: 0 }, content: { background: tokens.surface } } }),
    Table: Table.extend({ defaultProps: { verticalSpacing: 'md', horizontalSpacing: 'md' }, styles: { th: { color: tokens.muted, fontSize: '0.875rem', fontWeight: 550, background: tokens.canvas }, td: { verticalAlign: 'top' } } }),
    NavLink: NavLink.extend({ styles: { root: { minHeight: 44, borderRadius: tokens.radius.sm }, label: { fontWeight: 500 }, section: { color: 'inherit' } } }),
  },
});
export const cssVariablesResolver = () => ({
  variables: Object.fromEntries(Object.entries(tokens).filter(([, value]) => typeof value === 'string').map(([key, value]) => [`--le-${key}`, value])),
  light: { '--mantine-color-body': tokens.canvas, '--mantine-color-text': tokens.ink, '--mantine-color-dimmed': tokens.muted, '--mantine-color-default-border': tokens.border, '--mantine-color-placeholder': tokens.muted, '--mantine-color-error': tokens.danger }, dark: {},
});
