import type { ClipboardEvent, KeyboardEvent } from 'react';
import { allowsKey, filterText, type KeyFilterPattern } from '../lib/keyFilter';

export function useKeyFilter(pattern: KeyFilterPattern) {
  return {
    onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (!allowsKey(event.key, pattern)) event.preventDefault();
    },
    onPaste: (event: ClipboardEvent<HTMLInputElement>) => {
      const text = event.clipboardData.getData('text');
      if (filterText(text, pattern) !== text) event.preventDefault();
    },
  };
}
