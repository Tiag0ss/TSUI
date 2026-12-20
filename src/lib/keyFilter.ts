export type KeyFilterPattern = 'int' | 'num' | 'money' | 'hex' | 'alpha' | 'alphanum' | RegExp;

const PRESETS: Record<Exclude<KeyFilterPattern, RegExp>, RegExp> = {
  int: /[0-9]/,
  num: /[0-9.]/,
  money: /[0-9.,]/,
  hex: /[0-9a-fA-F]/,
  alpha: /[A-Za-z]/,
  alphanum: /[A-Za-z0-9]/,
};

export function resolveKeyFilter(pattern: KeyFilterPattern): RegExp {
  return pattern instanceof RegExp ? pattern : PRESETS[pattern];
}

export function allowsKey(key: string, pattern: KeyFilterPattern): boolean {
  if (key.length !== 1) return true;
  return resolveKeyFilter(pattern).test(key);
}

export function filterText(value: string, pattern: KeyFilterPattern): string {
  const regex = resolveKeyFilter(pattern);
  return [...value].filter((char) => regex.test(char)).join('');
}
