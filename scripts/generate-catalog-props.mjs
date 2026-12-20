import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import ts from 'typescript';

const root = new URL('..', import.meta.url).pathname;
const srcRoot = join(root, 'src');

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, files);
    else if (/\.(tsx|ts)$/.test(name) && !name.endsWith('.d.ts')) files.push(path);
  }
  return files;
}

const DESCRIPTIONS = {
  children: 'Nested content.',
  className: 'Extra class name.',
  disabled: 'Disables the control.',
  value: 'Current value.',
  defaultValue: 'Initial uncontrolled value.',
  onChange: 'Called when the value changes.',
  onClick: 'Click handler.',
  onClose: 'Called when the overlay should close.',
  onSelect: 'Called when an item is selected.',
  open: 'Whether the control is open.',
  label: 'Visible or accessible label.',
  title: 'Heading or title.',
  subtitle: 'Secondary line under the title.',
  header: 'Header content.',
  toolbar: 'Content between the header and the item list.',
  actions: 'Action controls.',
  navigation: 'Navigation slot content.',
  main: 'Primary content.',
  side: 'Side pane content.',
  maxWidth: 'Maximum column width.',
  sidePosition: 'Side pane position.',
  sideWidth: 'Side pane width.',
  showSide: 'Whether the side pane is visible.',
  equalSplit: 'Whether main and side share the width equally.',
  stackBelow: 'Viewport width below which the layout stacks.',
  pinned: 'Whether the header stays expanded.',
  defaultPinned: 'Initial pin state.',
  defaultOpen: 'Initial expanded state.',
  overflow: 'Content shown in the overflow menu.',
  placeholder: 'Hint shown when the field is empty.',
  items: 'Items to render.',
  options: 'Available options.',
  id: 'Element id.',
  name: 'Field or icon name.',
  size: 'Control size.',
  variant: 'Visual variant.',
  views: 'Saved views with id and label.',
  density: 'Row density. compact tightens padding; comfy is the default.',
  densityControl: 'Shows the Comfy and Compact toggle.',
  columnPicker: 'Shows the column visibility menu.',
  hiddenColumnIds: 'Controlled list of hidden column ids.',
  defaultHiddenColumnIds: 'Initially hidden column ids.',
  hideable: 'When false, the column stays visible in the picker.',
  persistKey: 'localStorage key used to restore column, density, and sort preferences.',
  labels: 'Optional translated strings for visible and accessible labels.',
  errors: 'Field errors keyed by FormItem name.',
  onSubmit: 'Called when the form is submitted. Default submit is prevented.',
  htmlFor: 'Associates the label with a control id. Generated when omitted.',
  preferences: 'Controlled table preferences.',
  defaultPreferences: 'Initial uncontrolled table preferences.',
  onPreferencesChange: 'Called when table preferences change.',
  min: 'Lowest allowed value.',
  max: 'Highest allowed value.',
  step: 'Increment between values.',
};

function humanize(name) {
  if (DESCRIPTIONS[name]) return DESCRIPTIONS[name];
  if (name.startsWith('on') && name.length > 2) return `Called on ${humanize(name.slice(2)).replace(/\.$/, '').toLowerCase()}.`;
  return `${name
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/^./, (char) => char.toUpperCase())}.`;
}

function typeText(checker, type, node) {
  const alias = type.aliasSymbol?.getName();
  if (alias === 'IconName') return 'IconName';
  if (type.isUnion?.()) {
    const parts = type.types.filter((part) => !(part.flags & ts.TypeFlags.Undefined) && !(part.flags & ts.TypeFlags.Null));
    if (parts.length === 1 && parts[0]?.aliasSymbol?.getName() === 'IconName') return 'IconName';
  }
  const text = checker.typeToString(type, node, ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseFullyQualifiedType);
  return text
    .replace(/import\("[^"]+"\)\./g, '')
    .replace(/\s*\|\s*undefined/g, '')
    .replace(/undefined\s*\|\s*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function collectLiteralProps(checker, type, node, into) {
  if (!type) return;
  if (type.isUnion()) {
    for (const part of type.types) collectLiteralProps(checker, part, node, into);
    return;
  }
  if (type.flags & ts.TypeFlags.Intersection) {
    for (const part of type.types) collectLiteralProps(checker, part, node, into);
    return;
  }
  const symbol = type.aliasSymbol ?? type.getSymbol();
  const name = symbol?.getName() ?? '';
  if (
    /HTMLAttributes|SVGAttributes|AriaAttributes|DOMAttributes|ButtonHTMLAttributes|InputHTMLAttributes|TextareaHTMLAttributes|SelectHTMLAttributes|AnchorHTMLAttributes/.test(
      name,
    )
  ) {
    return;
  }
  const props = type.getProperties();
  if (!props.length && type.aliasSymbol) {
    const declared = checker.getDeclaredTypeOfSymbol(type.aliasSymbol);
    if (declared !== type) collectLiteralProps(checker, declared, node, into);
    return;
  }
  for (const prop of props) {
    const propName = prop.getName();
    if (propName.startsWith('__') || into.has(propName)) continue;
    const decls = prop.getDeclarations() ?? [];
    const fromHtml = decls.some((decl) => {
      const file = decl.getSourceFile().fileName;
      return file.includes('node_modules') || file.includes('typescript/lib');
    });
    if (fromHtml) continue;
    const optional = Boolean(prop.flags & ts.SymbolFlags.Optional);
    const propType = checker.getTypeOfSymbolAtLocation(prop, decls[0] ?? node);
    let rendered = typeText(checker, propType, decls[0] ?? node) || 'unknown';
    if (propName === 'name' && rendered.includes('"pizza"') && rendered.includes('"zoom-out"')) rendered = 'IconName';
    into.set(propName, {
      name: propName,
      type: rendered,
      optional,
      description: humanize(propName),
    });
  }
}

function paramType(checker, signatureNode) {
  const signature = checker.getSignatureFromDeclaration(signatureNode);
  const param = signature?.parameters[0];
  if (!param) return null;
  const decl = param.valueDeclaration ?? signatureNode;
  return checker.getTypeOfSymbolAtLocation(param, decl);
}

function defaultsFromParams(node) {
  const defaults = {};
  const param = node.parameters?.[0];
  if (!param) return defaults;
  const pattern = ts.isObjectBindingPattern(param.name) ? param.name : null;
  if (!pattern) return defaults;
  for (const element of pattern.elements) {
    if (!ts.isBindingElement(element) || !element.initializer) continue;
    const name = element.name.getText();
    defaults[name] = element.initializer.getText();
  }
  return defaults;
}

const files = walk(srcRoot);
const program = ts.createProgram(files, {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  jsx: ts.JsxEmit.ReactJSX,
  strict: true,
  skipLibCheck: true,
  baseUrl: root,
  paths: {
    '@tiag0ss/tsui': ['src/index.ts'],
  },
});
const checker = program.getTypeChecker();
const catalog = {};

function remember(name, node) {
  if (!/^[A-Z]/.test(name) && !name.startsWith('use') && name !== 'createOverlayManager' && name !== 'showMessageBox' && name !== 'showToast') {
    return;
  }
  const type = paramType(checker, node);
  if (!type) return;
  const props = new Map();
  collectLiteralProps(checker, type, node, props);
  if (!props.size) return;
  const defaults = defaultsFromParams(node);
  catalog[name] = [...props.values()].map((prop) => ({
    name: prop.name,
    type: prop.type,
    ...(defaults[prop.name] ? { defaultValue: defaults[prop.name] } : {}),
    description: prop.description,
  }));
}

for (const file of files) {
  const source = program.getSourceFile(file);
  if (!source) continue;
  const visit = (node) => {
    if (ts.isFunctionDeclaration(node) && node.name && node.modifiers?.some((mod) => mod.kind === ts.SyntaxKind.ExportKeyword)) {
      remember(node.name.text, node);
    }
    if (ts.isVariableStatement(node) && node.modifiers?.some((mod) => mod.kind === ts.SyntaxKind.ExportKeyword)) {
      for (const decl of node.declarationList.declarations) {
        if (!ts.isIdentifier(decl.name) || !decl.initializer) continue;
        const init = decl.initializer;
        if (ts.isArrowFunction(init) || ts.isFunctionExpression(init)) remember(decl.name.text, init);
        if (ts.isCallExpression(init) && init.arguments.length) {
          const arg = init.arguments.find((item) => ts.isArrowFunction(item) || ts.isFunctionExpression(item));
          if (arg) remember(decl.name.text, arg);
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
}

const out = `export type GeneratedProp = {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
};

export const GENERATED_PROPS: Record<string, GeneratedProp[]> = ${JSON.stringify(catalog, null, 2)};
`;
writeFileSync(join(root, 'playground/catalogProps.ts'), out);
console.error(`Generated props for ${Object.keys(catalog).length} exports from ${relative(root, srcRoot)}`);
