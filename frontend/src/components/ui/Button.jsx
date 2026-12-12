import { Button as MantineButton } from '@mantine/core';
import { Link } from 'react-router-dom';
export default function Button({ variant = 'primary', to, type = 'button', children, ...props }) {
  const style = variant === 'danger' ? { variant: 'outline', color: 'red.8' } : { variant: variant === 'secondary' ? 'default' : variant === 'subtle' ? 'subtle' : 'filled' };
  return <MantineButton {...style} {...(to ? { component: Link, to } : { type })} {...props}>{children}</MantineButton>;
}