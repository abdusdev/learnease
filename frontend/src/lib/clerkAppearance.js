// One appearance at the provider covers sign-in, sign-up, account menus and modals.
export const clerkAppearance = {
  variables: {
    colorPrimary: 'var(--color-primary)',
    colorBackground: 'var(--color-surface)',
    colorText: '#f8fafc',
    colorTextSecondary: 'var(--color-muted)',
    colorTextOnPrimaryBackground: '#ffffff',
    colorInputBackground: 'var(--color-field)',
    colorInputText: '#f8fafc',
    colorDanger: '#fecaca',
    borderRadius: 'var(--radius-control)',
    fontFamily: 'inherit',
    fontSize: '1rem',
  },
  elements: {
    card: 'bg-surface text-white border border-outline shadow-lg',
    footer: 'bg-surface text-muted',
    formButtonPrimary: 'bg-primary text-white hover:bg-blue-700 min-h-11',
    formFieldInput: 'form-control',
    userButtonTrigger: 'min-h-11 min-w-11',
    userButtonPopoverCard: 'bg-surface text-white border border-outline',
    userButtonPopoverActionButton: 'min-h-11 text-white',
    footerActionLink: 'text-blue-200 underline min-h-11 inline-flex items-center',
  },
};
