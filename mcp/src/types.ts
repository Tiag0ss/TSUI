export type DocProp = {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
};

export type DocEntry = {
  id: string;
  title: string;
  group: string;
  summary: string;
  importPath?: string;
  importNames?: string[];
  usage?: string;
  props?: DocProp[];
  notes?: string[];
  keywords?: string[];
  index?: boolean;
  hidden?: boolean;
};

export type CatalogFile = {
  name: string;
  version: string;
  groups: string[];
  entries: DocEntry[];
};
