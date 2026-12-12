import { Container } from '@mantine/core';
export default function Page({ children, size = 'lg', ...props }) {
  return <Container component="main" id="main-content" tabIndex={-1} size={size} py={{ base: 'lg', sm: 'xl' }} px={{ base: 'md', sm: 'xl' }} className="app-page" {...props}>{children}</Container>;
}