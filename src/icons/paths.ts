import { icons, type LucideIcon } from 'lucide-react';
import { ICON_NAMES, type IconName } from './names.generated';

export { ICON_NAMES, type IconName };

function toKebab(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .replace(/([a-zA-Z])([0-9])/g, '$1-$2')
    .replace(/([0-9])([a-zA-Z])/g, '$1-$2')
    .toLowerCase();
}

function buildIcons(): Record<IconName, LucideIcon> {
  const registry = {} as Record<string, LucideIcon>;

  for (const [pascal, Glyph] of Object.entries(icons)) {
    registry[toKebab(pascal)] = Glyph;
  }

  for (const name of ICON_NAMES) {
    if (!registry[name]) throw new Error(`Missing Lucide icon "${name}".`);
  }

  return registry as Record<IconName, LucideIcon>;
}

export const ICONS = buildIcons();

export const ICON_GROUPS = ICON_NAMES.reduce<Array<{ id: string; title: string; names: IconName[] }>>((groups, name) => {
  const id = name[0] ?? '#';
  const current = groups[groups.length - 1];
  if (!current || current.id !== id) {
    groups.push({ id, title: id.toUpperCase(), names: [name] });
    return groups;
  }
  current.names.push(name);
  return groups;
}, []);
