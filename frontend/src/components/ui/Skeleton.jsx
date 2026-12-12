import { Skeleton as MantineSkeleton } from '@mantine/core';
export default function Skeleton(props) { return <MantineSkeleton height={24} radius="sm" aria-hidden="true" {...props} />; }