const TOKENS: Record<string, RegExp> = {
  '9': /\d/,
  a: /[A-Za-z]/,
  '*': /[A-Za-z0-9]/,
};

export function isMaskToken(char: string) {
  return char === '9' || char === 'a' || char === '*';
}

export function applyMask(raw: string, mask: string, slotChar = '_'): string {
  const pool = [...raw].filter((char) => char !== slotChar && char.trim() !== '');
  let index = 0;
  let masked = '';
  for (const token of mask) {
    const pattern = TOKENS[token];
    if (!pattern) {
      masked += token;
      continue;
    }
    while (index < pool.length && !pattern.test(pool[index]!)) index += 1;
    if (index >= pool.length) {
      masked += slotChar;
      continue;
    }
    masked += pool[index];
    index += 1;
  }
  return masked;
}

export function unmask(masked: string, mask: string, slotChar = '_'): string {
  let value = '';
  for (let index = 0; index < mask.length; index += 1) {
    if (!isMaskToken(mask[index]!)) continue;
    const char = masked[index];
    if (char && char !== slotChar) value += char;
  }
  return value;
}

export function maskComplete(masked: string, mask: string, slotChar = '_'): boolean {
  return unmask(masked, mask, slotChar).length === [...mask].filter(isMaskToken).length;
}
