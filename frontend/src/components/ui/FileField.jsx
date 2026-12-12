import { FileInput } from '@mantine/core';
import { Paperclip } from 'lucide-react';
export default function FileField({ hint, inputRef, ...props }) {
  return <FileInput ref={inputRef} description={hint} placeholder="Choose a file" leftSection={<Paperclip size={18} aria-hidden="true" />} size="md" styles={{ input: { minHeight: 44, height: 'auto', overflowWrap: 'anywhere', paddingBlock: 10 }, label: { marginBottom: 6, fontWeight: 550 } }} {...props} />;
}