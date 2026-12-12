import { Paper } from '@mantine/core';
export default function Card({ as = 'section', children, ...props }) { return <Paper component={as} {...props}>{children}</Paper>; }