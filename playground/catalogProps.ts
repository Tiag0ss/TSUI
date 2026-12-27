export type GeneratedProp = {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
};

export const GENERATED_PROPS: Record<string, GeneratedProp[]> = {
  "BarChart": [
    {
      "name": "data",
      "type": "ChartPoint[]",
      "description": "Data."
    },
    {
      "name": "series",
      "type": "ChartSeries[]",
      "description": "Series."
    },
    {
      "name": "categories",
      "type": "string[]",
      "description": "Categories."
    },
    {
      "name": "height",
      "type": "number",
      "defaultValue": "220",
      "description": "Height."
    },
    {
      "name": "zoom",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Zoom."
    }
  ],
  "LineChart": [
    {
      "name": "data",
      "type": "ChartPoint[]",
      "description": "Data."
    },
    {
      "name": "series",
      "type": "ChartSeries[]",
      "description": "Series."
    },
    {
      "name": "categories",
      "type": "string[]",
      "description": "Categories."
    },
    {
      "name": "height",
      "type": "number",
      "defaultValue": "220",
      "description": "Height."
    },
    {
      "name": "zoom",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Zoom."
    }
  ],
  "AreaChart": [
    {
      "name": "data",
      "type": "ChartPoint[]",
      "description": "Data."
    },
    {
      "name": "series",
      "type": "ChartSeries[]",
      "description": "Series."
    },
    {
      "name": "categories",
      "type": "string[]",
      "description": "Categories."
    },
    {
      "name": "height",
      "type": "number",
      "defaultValue": "220",
      "description": "Height."
    },
    {
      "name": "zoom",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Zoom."
    }
  ],
  "ScatterChart": [
    {
      "name": "data",
      "type": "{ x: number; y: number; label?: string; color?: string; }[]",
      "description": "Data."
    },
    {
      "name": "height",
      "type": "number",
      "defaultValue": "220",
      "description": "Height."
    }
  ],
  "PieChart": [
    {
      "name": "data",
      "type": "ChartPoint[]",
      "description": "Data."
    },
    {
      "name": "size",
      "type": "number",
      "defaultValue": "180",
      "description": "Control size."
    }
  ],
  "RadarChart": [
    {
      "name": "categories",
      "type": "string[]",
      "description": "Categories."
    },
    {
      "name": "series",
      "type": "ChartSeries[]",
      "description": "Series."
    },
    {
      "name": "height",
      "type": "number",
      "defaultValue": "240",
      "description": "Height."
    }
  ],
  "HeatmapChart": [
    {
      "name": "data",
      "type": "HeatmapCell[]",
      "description": "Data."
    },
    {
      "name": "height",
      "type": "number",
      "defaultValue": "220",
      "description": "Height."
    }
  ],
  "GaugeChart": [
    {
      "name": "value",
      "type": "number",
      "description": "Current value."
    },
    {
      "name": "min",
      "type": "number",
      "defaultValue": "0",
      "description": "Lowest allowed value."
    },
    {
      "name": "max",
      "type": "number",
      "defaultValue": "100",
      "description": "Highest allowed value."
    },
    {
      "name": "label",
      "type": "string",
      "description": "Visible or accessible label."
    },
    {
      "name": "size",
      "type": "number",
      "defaultValue": "180",
      "description": "Control size."
    }
  ],
  "Accordion": [
    {
      "name": "items",
      "type": "AccordionItem[]",
      "description": "Items to render."
    },
    {
      "name": "defaultExpanded",
      "type": "string[]",
      "description": "Default Expanded."
    },
    {
      "name": "exclusive",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Exclusive."
    }
  ],
  "AnimateOnScroll": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "animation",
      "type": "\"fade\" | \"rise\"",
      "defaultValue": "'rise'",
      "description": "Animation."
    },
    {
      "name": "once",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Called on ce."
    }
  ],
  "AppBar": [
    {
      "name": "title",
      "type": "ReactNode",
      "description": "Heading or title."
    },
    {
      "name": "leading",
      "type": "ReactNode",
      "description": "Leading."
    },
    {
      "name": "trailing",
      "type": "ReactNode",
      "description": "Trailing."
    },
    {
      "name": "position",
      "type": "\"static\" | \"sticky\" | \"fixed\"",
      "defaultValue": "'sticky'",
      "description": "Position."
    }
  ],
  "AuthShell": [
    {
      "name": "title",
      "type": "string",
      "description": "Heading or title."
    },
    {
      "name": "description",
      "type": "string",
      "description": "Description."
    },
    {
      "name": "brand",
      "type": "string",
      "defaultValue": "'TSUI'",
      "description": "Brand."
    },
    {
      "name": "logoUrl",
      "type": "string",
      "description": "Logo Url."
    },
    {
      "name": "footer",
      "type": "ReactNode",
      "description": "Footer."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "Autocomplete": [
    {
      "name": "id",
      "type": "string",
      "description": "Element id."
    },
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: string) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "options",
      "type": "AutocompleteOption[]",
      "description": "Available options."
    },
    {
      "name": "placeholder",
      "type": "string",
      "defaultValue": "'Search'",
      "description": "Hint shown when the field is empty."
    },
    {
      "name": "freeSolo",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Free Solo."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables the control."
    },
    {
      "name": "emptyLabel",
      "type": "string",
      "defaultValue": "'No matches'",
      "description": "Empty Label."
    }
  ],
  "Avatar": [
    {
      "name": "src",
      "type": "string",
      "description": "Src."
    },
    {
      "name": "alt",
      "type": "string",
      "description": "Alt."
    },
    {
      "name": "name",
      "type": "string",
      "description": "Field or icon name."
    },
    {
      "name": "userId",
      "type": "string | number",
      "description": "User Id."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"md\" | \"lg\"",
      "defaultValue": "'md'",
      "description": "Control size."
    }
  ],
  "AvatarBadge": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "status",
      "type": "AvatarBadgeStatus",
      "description": "Status."
    },
    {
      "name": "count",
      "type": "number",
      "description": "Count."
    },
    {
      "name": "max",
      "type": "number",
      "defaultValue": "99",
      "description": "Highest allowed value."
    }
  ],
  "Backdrop": [
    {
      "name": "open",
      "type": "boolean",
      "description": "Whether the control is open."
    },
    {
      "name": "invisible",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Invisible."
    },
    {
      "name": "onClick",
      "type": "(() => void)",
      "description": "Click handler."
    }
  ],
  "Badge": [
    {
      "name": "color",
      "type": "string",
      "description": "Color."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "BottomNavigation": [
    {
      "name": "items",
      "type": "BottomNavItem[]",
      "description": "Items to render."
    },
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(id: string) => void",
      "description": "Called when the value changes."
    }
  ],
  "Breadcrumbs": [
    {
      "name": "items",
      "type": "BreadcrumbItem[]",
      "description": "Items to render."
    }
  ],
  "Button": [
    {
      "name": "variant",
      "type": "ButtonVariant",
      "defaultValue": "'primary'",
      "description": "Visual variant."
    },
    {
      "name": "size",
      "type": "ButtonSize",
      "defaultValue": "'md'",
      "description": "Control size."
    },
    {
      "name": "loading",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Loading."
    },
    {
      "name": "icon",
      "type": "ReactNode",
      "description": "Icon."
    },
    {
      "name": "badge",
      "type": "ReactNode",
      "description": "Badge."
    }
  ],
  "ButtonGroup": [
    {
      "name": "orientation",
      "type": "\"horizontal\" | \"vertical\"",
      "defaultValue": "'horizontal'",
      "description": "Orientation."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "Card": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "Checkbox": [
    {
      "name": "label",
      "type": "ReactNode",
      "description": "Visible or accessible label."
    },
    {
      "name": "indeterminate",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Indeterminate."
    }
  ],
  "CheckboxGroup": [
    {
      "name": "direction",
      "type": "\"row\" | \"column\"",
      "defaultValue": "'column'",
      "description": "Direction."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "Chip": [
    {
      "name": "label",
      "type": "ReactNode",
      "description": "Visible or accessible label."
    },
    {
      "name": "selected",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Selected."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables the control."
    },
    {
      "name": "onClick",
      "type": "(() => void)",
      "description": "Click handler."
    },
    {
      "name": "onDelete",
      "type": "(() => void)",
      "description": "Called on delete."
    },
    {
      "name": "deleteLabel",
      "type": "string",
      "defaultValue": "'Remove'",
      "description": "Delete Label."
    },
    {
      "name": "avatar",
      "type": "ReactNode",
      "description": "Avatar."
    }
  ],
  "ClickAwayListener": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "onClickAway",
      "type": "(event: MouseEvent | TouchEvent) => void",
      "description": "Called on click away."
    }
  ],
  "ColorPalette": [
    {
      "name": "colors",
      "type": "string[]",
      "defaultValue": "DEFAULT_COLOR_PALETTE",
      "description": "Colors."
    },
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(color: string) => void",
      "description": "Called when the value changes."
    }
  ],
  "ColorPalettePopover": [
    {
      "name": "colors",
      "type": "string[]",
      "description": "Colors."
    },
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(color: string) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "label",
      "type": "string",
      "defaultValue": "'Color'",
      "description": "Visible or accessible label."
    }
  ],
  "ColorPicker": [
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(color: string) => void",
      "description": "Called when the value changes."
    }
  ],
  "Compare": [
    {
      "name": "before",
      "type": "string",
      "description": "Before."
    },
    {
      "name": "after",
      "type": "string",
      "description": "After."
    },
    {
      "name": "beforeAlt",
      "type": "string",
      "defaultValue": "'Before'",
      "description": "Before Alt."
    },
    {
      "name": "afterAlt",
      "type": "string",
      "defaultValue": "'After'",
      "description": "After Alt."
    },
    {
      "name": "beforeStyle",
      "type": "CSSProperties",
      "description": "Before Style."
    },
    {
      "name": "afterStyle",
      "type": "CSSProperties",
      "description": "After Style."
    }
  ],
  "CountBadge": [
    {
      "name": "count",
      "type": "number",
      "description": "Count."
    },
    {
      "name": "max",
      "type": "number",
      "defaultValue": "99",
      "description": "Highest allowed value."
    },
    {
      "name": "invisible",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Invisible."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "DataGrid": [
    {
      "name": "columns",
      "type": "TableColumn<T>[]",
      "description": "Columns."
    },
    {
      "name": "rows",
      "type": "T[]",
      "description": "Rows."
    },
    {
      "name": "pageSize",
      "type": "number",
      "defaultValue": "8",
      "description": "Page Size."
    },
    {
      "name": "searchPlaceholder",
      "type": "string",
      "description": "Search Placeholder."
    },
    {
      "name": "getSearchText",
      "type": "((row: T) => string)",
      "description": "Get Search Text."
    },
    {
      "name": "groupBy",
      "type": "((row: T) => string)",
      "description": "Group By."
    },
    {
      "name": "onRowsChange",
      "type": "((rows: T[]) => void)",
      "description": "Called on rows change."
    },
    {
      "name": "virtualize",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Virtualize."
    },
    {
      "name": "getChildren",
      "type": "((row: T) => T[])",
      "description": "Get Children."
    },
    {
      "name": "aggregations",
      "type": "Partial<Record<string, GridAggregate>>",
      "description": "Aggregations."
    },
    {
      "name": "defaultExpandedIds",
      "type": "string[]",
      "description": "Default Expanded Ids."
    },
    {
      "name": "exportable",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Exportable."
    },
    {
      "name": "selectable",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Selectable."
    },
    {
      "name": "emptyMessage",
      "type": "ReactNode",
      "description": "Empty Message."
    },
    {
      "name": "onRowClick",
      "type": "((row: T) => void)",
      "description": "Called on row click."
    },
    {
      "name": "selectedIds",
      "type": "string[]",
      "description": "Selected Ids."
    },
    {
      "name": "onSelectedIdsChange",
      "type": "((ids: string[]) => void)",
      "description": "Called on selected ids change."
    },
    {
      "name": "searchable",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Searchable."
    },
    {
      "name": "density",
      "type": "TableDensity",
      "defaultValue": "'comfy'",
      "description": "Row density. compact tightens padding; comfy is the default."
    },
    {
      "name": "densityControl",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Shows the Comfy and Compact toggle."
    },
    {
      "name": "onDensityChange",
      "type": "((density: TableDensity) => void)",
      "description": "Called on density change."
    },
    {
      "name": "hiddenColumnIds",
      "type": "string[]",
      "description": "Controlled list of hidden column ids."
    },
    {
      "name": "onHiddenColumnIdsChange",
      "type": "((ids: string[]) => void)",
      "description": "Called on hidden column ids change."
    },
    {
      "name": "labels",
      "type": "TableLabels",
      "description": "Optional translated strings for visible and accessible labels."
    },
    {
      "name": "rowHeight",
      "type": "number",
      "description": "Row Height."
    },
    {
      "name": "columnPicker",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Shows the column visibility menu."
    },
    {
      "name": "columnOrder",
      "type": "string[]",
      "description": "Column Order."
    },
    {
      "name": "onColumnOrderChange",
      "type": "((order: string[]) => void)",
      "description": "Called on column order change."
    },
    {
      "name": "pins",
      "type": "Partial<Record<string, \"\" | \"left\" | \"right\">>",
      "description": "Pins."
    },
    {
      "name": "onPinsChange",
      "type": "((pins: NonNullable<TablePreferences[\"pins\"]>) => void)",
      "description": "Called on pins change."
    },
    {
      "name": "widths",
      "type": "Record<string, number>",
      "description": "Widths."
    },
    {
      "name": "onWidthsChange",
      "type": "((widths: Record<string, number>) => void)",
      "description": "Called on widths change."
    },
    {
      "name": "sort",
      "type": "TableSort | null",
      "description": "Sort."
    },
    {
      "name": "onSortChange",
      "type": "((sort: TableSort | null) => void)",
      "description": "Called on sort change."
    }
  ],
  "DataView": [
    {
      "name": "items",
      "type": "T[]",
      "description": "Items to render."
    },
    {
      "name": "renderItem",
      "type": "(item: T, layout: DataViewLayout) => ReactNode",
      "description": "Render Item."
    },
    {
      "name": "layout",
      "type": "DataViewLayout",
      "description": "Layout."
    },
    {
      "name": "defaultLayout",
      "type": "DataViewLayout",
      "defaultValue": "'list'",
      "description": "Default Layout."
    },
    {
      "name": "onLayoutChange",
      "type": "((layout: DataViewLayout) => void)",
      "description": "Called on layout change."
    },
    {
      "name": "pageSize",
      "type": "number",
      "defaultValue": "6",
      "description": "Page Size."
    },
    {
      "name": "sort",
      "type": "((left: T, right: T) => number)",
      "description": "Sort."
    },
    {
      "name": "emptyTitle",
      "type": "string",
      "defaultValue": "'No items'",
      "description": "Empty Title."
    },
    {
      "name": "emptyMessage",
      "type": "string",
      "defaultValue": "'There is nothing to show.'",
      "description": "Empty Message."
    }
  ],
  "DateField": [
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: string) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "min",
      "type": "string",
      "description": "Lowest allowed value."
    },
    {
      "name": "max",
      "type": "string",
      "description": "Highest allowed value."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "description": "Disables the control."
    },
    {
      "name": "id",
      "type": "string",
      "description": "Element id."
    },
    {
      "name": "invalid",
      "type": "boolean",
      "description": "Invalid."
    }
  ],
  "TimeField": [
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: string) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "description": "Disables the control."
    },
    {
      "name": "id",
      "type": "string",
      "description": "Element id."
    },
    {
      "name": "invalid",
      "type": "boolean",
      "description": "Invalid."
    }
  ],
  "Calendar": [
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "values",
      "type": "string[]",
      "description": "Values."
    },
    {
      "name": "onChange",
      "type": "(iso: string) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "min",
      "type": "string",
      "description": "Lowest allowed value."
    },
    {
      "name": "max",
      "type": "string",
      "description": "Highest allowed value."
    },
    {
      "name": "rangeStart",
      "type": "string",
      "description": "Range Start."
    },
    {
      "name": "rangeEnd",
      "type": "string",
      "description": "Range End."
    },
    {
      "name": "legend",
      "type": "CalendarLegendItem[]",
      "description": "Legend."
    },
    {
      "name": "labels",
      "type": "DatePickerLabels",
      "description": "Optional translated strings for visible and accessible labels."
    }
  ],
  "DatePicker": [
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: string) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "min",
      "type": "string",
      "description": "Lowest allowed value."
    },
    {
      "name": "max",
      "type": "string",
      "description": "Highest allowed value."
    },
    {
      "name": "placeholder",
      "type": "string",
      "defaultValue": "'Select date'",
      "description": "Hint shown when the field is empty."
    },
    {
      "name": "variant",
      "type": "DatePickerVariant",
      "defaultValue": "'popover'",
      "description": "Visual variant."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "description": "Disables the control."
    },
    {
      "name": "id",
      "type": "string",
      "description": "Element id."
    },
    {
      "name": "invalid",
      "type": "boolean",
      "description": "Invalid."
    },
    {
      "name": "labels",
      "type": "DatePickerLabels",
      "description": "Optional translated strings for visible and accessible labels."
    }
  ],
  "MultiDatePicker": [
    {
      "name": "values",
      "type": "string[]",
      "description": "Values."
    },
    {
      "name": "onChange",
      "type": "(values: string[]) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "min",
      "type": "string",
      "description": "Lowest allowed value."
    },
    {
      "name": "max",
      "type": "string",
      "description": "Highest allowed value."
    },
    {
      "name": "placeholder",
      "type": "string",
      "defaultValue": "'Select dates'",
      "description": "Hint shown when the field is empty."
    },
    {
      "name": "labels",
      "type": "DatePickerLabels",
      "description": "Optional translated strings for visible and accessible labels."
    }
  ],
  "DateTimePicker": [
    {
      "name": "date",
      "type": "string",
      "description": "Date."
    },
    {
      "name": "time",
      "type": "string",
      "description": "Time."
    },
    {
      "name": "onChange",
      "type": "(next: { date: string; time: string; }) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "labels",
      "type": "DatePickerLabels",
      "description": "Optional translated strings for visible and accessible labels."
    }
  ],
  "TimeRangePicker": [
    {
      "name": "start",
      "type": "string",
      "description": "Start."
    },
    {
      "name": "end",
      "type": "string",
      "description": "End."
    },
    {
      "name": "onChange",
      "type": "(next: { start: string; end: string; }) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "min",
      "type": "string",
      "description": "Lowest allowed value."
    },
    {
      "name": "max",
      "type": "string",
      "description": "Highest allowed value."
    },
    {
      "name": "clock",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Clock."
    }
  ],
  "DateTimeRangePicker": [
    {
      "name": "startDate",
      "type": "string",
      "description": "Start Date."
    },
    {
      "name": "startTime",
      "type": "string",
      "description": "Start Time."
    },
    {
      "name": "endDate",
      "type": "string",
      "description": "End Date."
    },
    {
      "name": "endTime",
      "type": "string",
      "description": "End Time."
    },
    {
      "name": "onChange",
      "type": "(next: { startDate: string; startTime: string; endDate: string; endTime: string; }) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "labels",
      "type": "DatePickerLabels",
      "description": "Optional translated strings for visible and accessible labels."
    }
  ],
  "DateRangePicker": [
    {
      "name": "start",
      "type": "string",
      "description": "Start."
    },
    {
      "name": "end",
      "type": "string",
      "description": "End."
    },
    {
      "name": "onChange",
      "type": "(next: { start: string; end: string; }) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "min",
      "type": "string",
      "description": "Lowest allowed value."
    },
    {
      "name": "max",
      "type": "string",
      "description": "Highest allowed value."
    },
    {
      "name": "labels",
      "type": "DatePickerLabels",
      "description": "Optional translated strings for visible and accessible labels."
    }
  ],
  "AvatarGroup": [
    {
      "name": "items",
      "type": "{ name: string; src?: string; }[]",
      "description": "Items to render."
    },
    {
      "name": "max",
      "type": "number",
      "defaultValue": "4",
      "description": "Highest allowed value."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"md\" | \"lg\"",
      "defaultValue": "'md'",
      "description": "Control size."
    }
  ],
  "CalendarLegend": [
    {
      "name": "items",
      "type": "CalendarLegendItem[]",
      "description": "Items to render."
    }
  ],
  "ExpandableText": [
    {
      "name": "children",
      "type": "string",
      "description": "Nested content."
    },
    {
      "name": "maxChars",
      "type": "number",
      "defaultValue": "140",
      "description": "Max Chars."
    },
    {
      "name": "moreLabel",
      "type": "string",
      "defaultValue": "'Show more'",
      "description": "More Label."
    },
    {
      "name": "lessLabel",
      "type": "string",
      "defaultValue": "'Show less'",
      "description": "Less Label."
    }
  ],
  "Carousel": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "autoPlayMs",
      "type": "number",
      "description": "Auto Play Ms."
    }
  ],
  "MediaGallery": [
    {
      "name": "items",
      "type": "MediaGalleryItem[]",
      "description": "Items to render."
    }
  ],
  "StatusText": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "state",
      "type": "\"none\" | \"success\" | \"warning\" | \"error\" | \"info\"",
      "defaultValue": "'none'",
      "description": "State."
    },
    {
      "name": "inverted",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Inverted."
    },
    {
      "name": "icon",
      "type": "ReactNode",
      "description": "Icon."
    }
  ],
  "Drawer": [
    {
      "name": "open",
      "type": "boolean",
      "description": "Whether the control is open."
    },
    {
      "name": "title",
      "type": "ReactNode",
      "description": "Heading or title."
    },
    {
      "name": "side",
      "type": "\"left\" | \"right\"",
      "defaultValue": "'right'",
      "description": "Side pane content."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"md\" | \"lg\"",
      "defaultValue": "'md'",
      "description": "Control size."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "onClose",
      "type": "() => void",
      "description": "Called when the overlay should close."
    },
    {
      "name": "closeLabel",
      "type": "string",
      "defaultValue": "'Close'",
      "description": "Close Label."
    }
  ],
  "DropdownMenu": [
    {
      "name": "label",
      "type": "ReactNode",
      "description": "Visible or accessible label."
    },
    {
      "name": "items",
      "type": "DropdownItem[]",
      "description": "Items to render."
    }
  ],
  "ContextMenu": [
    {
      "name": "items",
      "type": "DropdownItem[]",
      "description": "Items to render."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "DynamicDateRange": [
    {
      "name": "value",
      "type": "DynamicDateRangeValue",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: DynamicDateRangeValue) => void",
      "description": "Called when the value changes."
    }
  ],
  "EmptyState": [
    {
      "name": "icon",
      "type": "ReactNode",
      "description": "Icon."
    },
    {
      "name": "title",
      "type": "string",
      "description": "Heading or title."
    },
    {
      "name": "message",
      "type": "string",
      "description": "Message."
    },
    {
      "name": "primaryAction",
      "type": "{ label: string; onClick: () => void; }",
      "description": "Primary Action."
    },
    {
      "name": "secondaryAction",
      "type": "{ label: string; onClick: () => void; }",
      "description": "Secondary Action."
    }
  ],
  "Fab": [
    {
      "name": "label",
      "type": "string",
      "description": "Visible or accessible label."
    },
    {
      "name": "icon",
      "type": "ReactNode",
      "description": "Icon."
    },
    {
      "name": "variant",
      "type": "\"circular\" | \"extended\"",
      "defaultValue": "'circular'",
      "description": "Visual variant."
    },
    {
      "name": "anchor",
      "type": "\"inline\" | \"end\"",
      "defaultValue": "'inline'",
      "description": "Anchor."
    }
  ],
  "Spinner": [
    {
      "name": "label",
      "type": "string",
      "defaultValue": "'Loading'",
      "description": "Visible or accessible label."
    }
  ],
  "Banner": [
    {
      "name": "tone",
      "type": "\"success\" | \"error\" | \"info\" | \"warn\"",
      "defaultValue": "'info'",
      "description": "Tone."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "Tooltip": [
    {
      "name": "label",
      "type": "string",
      "description": "Visible or accessible label."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "placement",
      "type": "TooltipPlacement",
      "defaultValue": "'top'",
      "description": "Placement."
    },
    {
      "name": "delay",
      "type": "number",
      "defaultValue": "200",
      "description": "Delay."
    }
  ],
  "Field": [
    {
      "name": "label",
      "type": "ReactNode",
      "description": "Visible or accessible label."
    },
    {
      "name": "htmlFor",
      "type": "string",
      "description": "Associates the label with a control id. Generated when omitted."
    },
    {
      "name": "required",
      "type": "boolean",
      "description": "Required."
    },
    {
      "name": "hint",
      "type": "ReactNode",
      "description": "Hint."
    },
    {
      "name": "error",
      "type": "ReactNode",
      "description": "Error."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "FileUploader": [
    {
      "name": "accept",
      "type": "string",
      "description": "Accept."
    },
    {
      "name": "multiple",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Multiple."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables the control."
    },
    {
      "name": "label",
      "type": "string",
      "defaultValue": "'Choose files'",
      "description": "Visible or accessible label."
    },
    {
      "name": "dropLabel",
      "type": "string",
      "defaultValue": "'Drop files here'",
      "description": "Drop Label."
    },
    {
      "name": "onFiles",
      "type": "(files: File[]) => void",
      "description": "Called on files."
    }
  ],
  "UploadCollection": [
    {
      "name": "items",
      "type": "UploadedFile[]",
      "description": "Items to render."
    },
    {
      "name": "onRemove",
      "type": "((id: string) => void)",
      "description": "Called on remove."
    },
    {
      "name": "emptyLabel",
      "type": "string",
      "defaultValue": "'No files'",
      "description": "Empty Label."
    }
  ],
  "FilterToolbar": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "actions",
      "type": "ReactNode",
      "description": "Action controls."
    },
    {
      "name": "applied",
      "type": "ReactNode",
      "description": "Applied."
    },
    {
      "name": "title",
      "type": "ReactNode",
      "defaultValue": "'Filters'",
      "description": "Heading or title."
    },
    {
      "name": "activeCount",
      "type": "number",
      "defaultValue": "0",
      "description": "Active Count."
    },
    {
      "name": "onClear",
      "type": "(() => void)",
      "description": "Called on clear."
    },
    {
      "name": "clearLabel",
      "type": "string",
      "defaultValue": "'Clear'",
      "description": "Clear Label."
    },
    {
      "name": "hideLabel",
      "type": "string",
      "defaultValue": "'Hide filters'",
      "description": "Hide Label."
    },
    {
      "name": "showLabel",
      "type": "string",
      "defaultValue": "'Show filters'",
      "description": "Show Label."
    },
    {
      "name": "collapsible",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Collapsible."
    },
    {
      "name": "defaultOpen",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Initial expanded state."
    }
  ],
  "FilterToolbarField": [
    {
      "name": "label",
      "type": "ReactNode",
      "description": "Visible or accessible label."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "FloatLabel": [
    {
      "name": "label",
      "type": "ReactNode",
      "description": "Visible or accessible label."
    },
    {
      "name": "htmlFor",
      "type": "string",
      "description": "Associates the label with a control id. Generated when omitted."
    },
    {
      "name": "variant",
      "type": "\"over\" | \"in\" | \"on\"",
      "defaultValue": "'over'",
      "description": "Visual variant."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "InsetLabel": [
    {
      "name": "label",
      "type": "ReactNode",
      "description": "Visible or accessible label."
    },
    {
      "name": "htmlFor",
      "type": "string",
      "description": "Associates the label with a control id. Generated when omitted."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "FocusTrap": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "trapped",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Trapped."
    },
    {
      "name": "onEscape",
      "type": "(() => void)",
      "description": "Called on escape."
    }
  ],
  "Icon": [
    {
      "name": "name",
      "type": "IconName",
      "description": "Field or icon name."
    },
    {
      "name": "size",
      "type": "number",
      "defaultValue": "16",
      "description": "Control size."
    },
    {
      "name": "title",
      "type": "string",
      "description": "Heading or title."
    }
  ],
  "IconButton": [
    {
      "name": "label",
      "type": "string",
      "description": "Visible or accessible label."
    },
    {
      "name": "icon",
      "type": "ReactNode",
      "description": "Icon."
    }
  ],
  "ImageLightbox": [
    {
      "name": "src",
      "type": "string | null",
      "description": "Src."
    },
    {
      "name": "alt",
      "type": "string",
      "description": "Alt."
    },
    {
      "name": "onClose",
      "type": "() => void",
      "description": "Called when the overlay should close."
    },
    {
      "name": "closeLabel",
      "type": "string",
      "defaultValue": "'Close'",
      "description": "Close Label."
    }
  ],
  "ImageList": [
    {
      "name": "items",
      "type": "ImageListItem[]",
      "description": "Items to render."
    },
    {
      "name": "columns",
      "type": "number",
      "defaultValue": "3",
      "description": "Columns."
    },
    {
      "name": "onItemClick",
      "type": "((item: ImageListItem) => void)",
      "description": "Called on item click."
    }
  ],
  "MetricHeader": [
    {
      "name": "title",
      "type": "string",
      "description": "Heading or title."
    },
    {
      "name": "subtitle",
      "type": "string",
      "description": "Secondary line under the title."
    },
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "scale",
      "type": "string",
      "description": "Scale."
    },
    {
      "name": "trend",
      "type": "\"none\" | \"up\" | \"down\"",
      "description": "Trend."
    },
    {
      "name": "state",
      "type": "\"none\" | \"success\" | \"warning\" | \"error\"",
      "defaultValue": "'none'",
      "description": "State."
    }
  ],
  "MetricStat": [
    {
      "name": "title",
      "type": "string",
      "description": "Heading or title."
    },
    {
      "name": "number",
      "type": "string | number",
      "description": "Number."
    },
    {
      "name": "unit",
      "type": "string",
      "description": "Unit."
    },
    {
      "name": "state",
      "type": "\"none\" | \"success\" | \"warning\" | \"error\"",
      "defaultValue": "'none'",
      "description": "State."
    }
  ],
  "HeroBanner": [
    {
      "name": "title",
      "type": "string",
      "description": "Heading or title."
    },
    {
      "name": "subtitle",
      "type": "string",
      "description": "Secondary line under the title."
    },
    {
      "name": "image",
      "type": "string",
      "description": "Image."
    },
    {
      "name": "actions",
      "type": "ReactNode",
      "description": "Action controls."
    }
  ],
  "InlineTextField": [
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(event: ChangeEvent<HTMLInputElement>) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "onKeyDown",
      "type": "((event: KeyboardEvent<HTMLInputElement>) => void)",
      "description": "Called on key down."
    },
    {
      "name": "inputRef",
      "type": "RefObject<HTMLInputElement | null>",
      "description": "Input Ref."
    },
    {
      "name": "placeholder",
      "type": "string",
      "description": "Hint shown when the field is empty."
    },
    {
      "name": "autoFocus",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Auto Focus."
    }
  ],
  "InlineDateField": [
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(event: ChangeEvent<HTMLInputElement>) => void",
      "description": "Called when the value changes."
    }
  ],
  "Inplace": [
    {
      "name": "display",
      "type": "ReactNode",
      "description": "Display."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "open",
      "type": "boolean",
      "description": "Whether the control is open."
    },
    {
      "name": "defaultOpen",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Initial expanded state."
    },
    {
      "name": "onOpenChange",
      "type": "((open: boolean) => void)",
      "description": "Called on open change."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables the control."
    }
  ],
  "InputGroup": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "InputGroupAddon": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "InputMask": [
    {
      "name": "mask",
      "type": "string",
      "description": "Mask."
    },
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: string, masked: string) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "slotChar",
      "type": "string",
      "defaultValue": "'_'",
      "description": "Slot Char."
    },
    {
      "name": "unmask",
      "type": "boolean",
      "description": "Unmask."
    },
    {
      "name": "invalid",
      "type": "boolean",
      "description": "Invalid."
    }
  ],
  "InputOtp": [
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: string) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "length",
      "type": "number",
      "defaultValue": "6",
      "description": "Length."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables the control."
    },
    {
      "name": "invalid",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Invalid."
    }
  ],
  "Knob": [
    {
      "name": "value",
      "type": "number",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: number) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "min",
      "type": "number",
      "defaultValue": "0",
      "description": "Lowest allowed value."
    },
    {
      "name": "max",
      "type": "number",
      "defaultValue": "100",
      "description": "Highest allowed value."
    },
    {
      "name": "step",
      "type": "number",
      "defaultValue": "1",
      "description": "Increment between values."
    },
    {
      "name": "size",
      "type": "number",
      "defaultValue": "120",
      "description": "Control size."
    },
    {
      "name": "label",
      "type": "string",
      "defaultValue": "'Value'",
      "description": "Visible or accessible label."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables the control."
    }
  ],
  "Label": [
    {
      "name": "required",
      "type": "boolean",
      "description": "Required."
    },
    {
      "name": "hint",
      "type": "ReactNode",
      "description": "Hint."
    }
  ],
  "Box": [
    {
      "name": "as",
      "type": "ElementType",
      "description": "As."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "Stack": [
    {
      "name": "direction",
      "type": "\"row\" | \"column\"",
      "defaultValue": "'column'",
      "description": "Direction."
    },
    {
      "name": "gap",
      "type": "Space",
      "defaultValue": "2",
      "description": "Gap."
    },
    {
      "name": "align",
      "type": "Property.AlignItems",
      "description": "Align."
    },
    {
      "name": "justify",
      "type": "Property.JustifyContent",
      "description": "Justify."
    },
    {
      "name": "wrap",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Wrap."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "Container": [
    {
      "name": "maxWidth",
      "type": "false | \"sm\" | \"md\" | \"lg\" | \"xl\"",
      "defaultValue": "'lg'",
      "description": "Maximum column width."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "Grid": [
    {
      "name": "columns",
      "type": "string | number",
      "defaultValue": "12",
      "description": "Columns."
    },
    {
      "name": "gap",
      "type": "Space",
      "defaultValue": "2",
      "description": "Gap."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "GridItem": [
    {
      "name": "span",
      "type": "number",
      "defaultValue": "12",
      "description": "Span."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "Masonry": [
    {
      "name": "columns",
      "type": "number",
      "defaultValue": "3",
      "description": "Columns."
    },
    {
      "name": "gap",
      "type": "Space",
      "defaultValue": "2",
      "description": "Gap."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "Paper": [
    {
      "name": "elevation",
      "type": "0 | 1 | 2 | 3",
      "defaultValue": "1",
      "description": "Elevation."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "Divider": [
    {
      "name": "orientation",
      "type": "\"horizontal\" | \"vertical\"",
      "defaultValue": "'horizontal'",
      "description": "Orientation."
    }
  ],
  "Link": [
    {
      "name": "underline",
      "type": "\"none\" | \"always\" | \"hover\"",
      "defaultValue": "'hover'",
      "description": "Underline."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "List": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "ListItem": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "secondary",
      "type": "ReactNode",
      "description": "Secondary."
    },
    {
      "name": "leading",
      "type": "ReactNode",
      "description": "Leading."
    },
    {
      "name": "trailing",
      "type": "ReactNode",
      "description": "Trailing."
    }
  ],
  "ListItemButton": [
    {
      "name": "selected",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Selected."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "draggable",
      "type": "boolean",
      "description": "Draggable."
    },
    {
      "name": "onDragStart",
      "type": "DragEventHandler<HTMLLIElement>",
      "description": "Called on drag start."
    },
    {
      "name": "onDragEnd",
      "type": "DragEventHandler<HTMLLIElement>",
      "description": "Called on drag end."
    }
  ],
  "Listbox": [
    {
      "name": "options",
      "type": "ListboxOption[]",
      "description": "Available options."
    },
    {
      "name": "value",
      "type": "string | number | (string | number)[]",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: string | number | Array<string | number>) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "multiple",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Multiple."
    },
    {
      "name": "filter",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Filter."
    },
    {
      "name": "emptyLabel",
      "type": "string",
      "defaultValue": "'No matches'",
      "description": "Empty Label."
    },
    {
      "name": "filterPlaceholder",
      "type": "string",
      "defaultValue": "'Filter'",
      "description": "Filter Placeholder."
    }
  ],
  "Menubar": [
    {
      "name": "menus",
      "type": "MenubarMenu[]",
      "description": "Menus."
    }
  ],
  "MermaidLightbox": [
    {
      "name": "svgHtml",
      "type": "string | null",
      "description": "Svg Html."
    },
    {
      "name": "onClose",
      "type": "() => void",
      "description": "Called when the overlay should close."
    }
  ],
  "MessageBox": [
    {
      "name": "open",
      "type": "boolean",
      "description": "Whether the control is open."
    },
    {
      "name": "type",
      "type": "MessageBoxType",
      "defaultValue": "'information'",
      "description": "Type."
    },
    {
      "name": "title",
      "type": "string",
      "description": "Heading or title."
    },
    {
      "name": "message",
      "type": "ReactNode",
      "description": "Message."
    },
    {
      "name": "confirmLabel",
      "type": "string",
      "defaultValue": "'OK'",
      "description": "Confirm Label."
    },
    {
      "name": "cancelLabel",
      "type": "string",
      "defaultValue": "'Cancel'",
      "description": "Cancel Label."
    },
    {
      "name": "danger",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Danger."
    },
    {
      "name": "altConfirmLabel",
      "type": "string",
      "description": "Alt Confirm Label."
    },
    {
      "name": "onAction",
      "type": "(action: MessageBoxAction) => void",
      "description": "Called on action."
    }
  ],
  "showMessageBox": [
    {
      "name": "type",
      "type": "MessageBoxType",
      "description": "Type."
    },
    {
      "name": "title",
      "type": "string",
      "description": "Heading or title."
    },
    {
      "name": "message",
      "type": "ReactNode",
      "description": "Message."
    },
    {
      "name": "confirmLabel",
      "type": "string",
      "description": "Confirm Label."
    },
    {
      "name": "cancelLabel",
      "type": "string",
      "description": "Cancel Label."
    },
    {
      "name": "danger",
      "type": "boolean",
      "description": "Danger."
    },
    {
      "name": "altConfirmLabel",
      "type": "string",
      "description": "Alt Confirm Label."
    }
  ],
  "MeterGroup": [
    {
      "name": "items",
      "type": "MeterItem[]",
      "description": "Items to render."
    },
    {
      "name": "max",
      "type": "number",
      "defaultValue": "100",
      "description": "Highest allowed value."
    },
    {
      "name": "orientation",
      "type": "\"horizontal\" | \"vertical\"",
      "defaultValue": "'horizontal'",
      "description": "Orientation."
    }
  ],
  "Modal": [
    {
      "name": "open",
      "type": "boolean",
      "description": "Whether the control is open."
    },
    {
      "name": "title",
      "type": "ReactNode",
      "description": "Heading or title."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "footer",
      "type": "ReactNode",
      "description": "Footer."
    },
    {
      "name": "size",
      "type": "ModalSize",
      "defaultValue": "'md'",
      "description": "Control size."
    },
    {
      "name": "onClose",
      "type": "() => void",
      "description": "Called when the overlay should close."
    },
    {
      "name": "closeLabel",
      "type": "string",
      "defaultValue": "'Close'",
      "description": "Close Label."
    }
  ],
  "MultiInput": [
    {
      "name": "id",
      "type": "string",
      "description": "Element id."
    },
    {
      "name": "tokens",
      "type": "string[]",
      "description": "Tokens."
    },
    {
      "name": "onTokensChange",
      "type": "(tokens: string[]) => void",
      "description": "Called on tokens change."
    },
    {
      "name": "suggestions",
      "type": "string[]",
      "defaultValue": "[]",
      "description": "Suggestions."
    },
    {
      "name": "placeholder",
      "type": "string",
      "defaultValue": "'Add value'",
      "description": "Hint shown when the field is empty."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables the control."
    }
  ],
  "NoSsr": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "fallback",
      "type": "ReactNode",
      "defaultValue": "null",
      "description": "Fallback."
    }
  ],
  "NotificationList": [
    {
      "name": "items",
      "type": "NotificationItem[]",
      "description": "Items to render."
    },
    {
      "name": "onItemClick",
      "type": "((item: NotificationItem) => void)",
      "description": "Called on item click."
    },
    {
      "name": "emptyLabel",
      "type": "string",
      "defaultValue": "'No notifications'",
      "description": "Empty Label."
    }
  ],
  "NumberField": [
    {
      "name": "value",
      "type": "number",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: number) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "min",
      "type": "number",
      "description": "Lowest allowed value."
    },
    {
      "name": "max",
      "type": "number",
      "description": "Highest allowed value."
    },
    {
      "name": "step",
      "type": "number",
      "defaultValue": "1",
      "description": "Increment between values."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables the control."
    },
    {
      "name": "id",
      "type": "string",
      "description": "Element id."
    },
    {
      "name": "decreaseLabel",
      "type": "string",
      "defaultValue": "'Decrease'",
      "description": "Decrease Label."
    },
    {
      "name": "increaseLabel",
      "type": "string",
      "defaultValue": "'Increase'",
      "description": "Increase Label."
    }
  ],
  "OrderList": [
    {
      "name": "items",
      "type": "OrderListItem[]",
      "description": "Items to render."
    },
    {
      "name": "onChange",
      "type": "(items: OrderListItem[]) => void",
      "description": "Called when the value changes."
    }
  ],
  "OrganizationChart": [
    {
      "name": "nodes",
      "type": "OrgNode[]",
      "description": "Nodes."
    },
    {
      "name": "selectedId",
      "type": "string",
      "description": "Selected Id."
    },
    {
      "name": "onSelect",
      "type": "((id: string) => void)",
      "description": "Called when an item is selected."
    }
  ],
  "ActionSheet": [
    {
      "name": "open",
      "type": "boolean",
      "description": "Whether the control is open."
    },
    {
      "name": "title",
      "type": "string",
      "defaultValue": "'Actions'",
      "description": "Heading or title."
    },
    {
      "name": "actions",
      "type": "{ id: string; label: string; danger?: boolean; onClick?: () => void; }[]",
      "description": "Action controls."
    },
    {
      "name": "onClose",
      "type": "() => void",
      "description": "Called when the overlay should close."
    }
  ],
  "PickerDialog": [
    {
      "name": "open",
      "type": "boolean",
      "description": "Whether the control is open."
    },
    {
      "name": "title",
      "type": "string",
      "defaultValue": "'Select'",
      "description": "Heading or title."
    },
    {
      "name": "items",
      "type": "PickerDialogItem[]",
      "description": "Items to render."
    },
    {
      "name": "multiple",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Multiple."
    },
    {
      "name": "selectedIds",
      "type": "string[]",
      "description": "Selected Ids."
    },
    {
      "name": "onConfirm",
      "type": "(ids: string[]) => void",
      "description": "Called on confirm."
    },
    {
      "name": "onClose",
      "type": "() => void",
      "description": "Called when the overlay should close."
    }
  ],
  "ViewSettings": [
    {
      "name": "open",
      "type": "boolean",
      "description": "Whether the control is open."
    },
    {
      "name": "sortFields",
      "type": "{ id: string; label: string; }[]",
      "description": "Sort Fields."
    },
    {
      "name": "filterFields",
      "type": "{ id: string; label: string; options: string[]; }[]",
      "description": "Filter Fields."
    },
    {
      "name": "groupFields",
      "type": "{ id: string; label: string; }[]",
      "description": "Group Fields."
    },
    {
      "name": "onConfirm",
      "type": "(value: { sortBy: string; descending: boolean; filters: Record<string, string>; groupBy: string; }) => void",
      "description": "Called on confirm."
    },
    {
      "name": "onClose",
      "type": "() => void",
      "description": "Called when the overlay should close."
    }
  ],
  "SavedViews": [
    {
      "name": "views",
      "type": "{ id: string; label: string; }[]",
      "description": "Saved views with id and label."
    },
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(id: string) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "onSave",
      "type": "(() => void)",
      "description": "Called on save."
    }
  ],
  "UserSettingsDialog": [
    {
      "name": "open",
      "type": "boolean",
      "description": "Whether the control is open."
    },
    {
      "name": "onClose",
      "type": "() => void",
      "description": "Called when the overlay should close."
    }
  ],
  "BarcodeScannerDialog": [
    {
      "name": "open",
      "type": "boolean",
      "description": "Whether the control is open."
    },
    {
      "name": "onClose",
      "type": "() => void",
      "description": "Called when the overlay should close."
    },
    {
      "name": "onScan",
      "type": "(value: string) => void",
      "description": "Called on scan."
    }
  ],
  "PageStickyChrome": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Extra class name."
    }
  ],
  "PageStickyActions": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Extra class name."
    }
  ],
  "Bar": [
    {
      "name": "start",
      "type": "ReactNode",
      "description": "Start."
    },
    {
      "name": "middle",
      "type": "ReactNode",
      "description": "Middle."
    },
    {
      "name": "end",
      "type": "ReactNode",
      "description": "End."
    }
  ],
  "Page": [
    {
      "name": "header",
      "type": "ReactNode",
      "description": "Header content."
    },
    {
      "name": "footer",
      "type": "ReactNode",
      "description": "Footer."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "Panel": [
    {
      "name": "header",
      "type": "ReactNode",
      "description": "Header content."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "defaultCollapsed",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Default Collapsed."
    }
  ],
  "ScrollPage": [
    {
      "name": "title",
      "type": "string",
      "description": "Heading or title."
    },
    {
      "name": "subtitle",
      "type": "string",
      "description": "Secondary line under the title."
    },
    {
      "name": "actions",
      "type": "ReactNode",
      "description": "Action controls."
    },
    {
      "name": "header",
      "type": "ReactNode",
      "description": "Header content."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Extra class name."
    },
    {
      "name": "pinned",
      "type": "boolean",
      "description": "Whether the header stays expanded."
    },
    {
      "name": "defaultPinned",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Initial pin state."
    },
    {
      "name": "onPinnedChange",
      "type": "((pinned: boolean) => void)",
      "description": "Called on pinned change."
    }
  ],
  "SideContent": [
    {
      "name": "main",
      "type": "ReactNode",
      "description": "Primary content."
    },
    {
      "name": "side",
      "type": "ReactNode",
      "description": "Side pane content."
    },
    {
      "name": "sidePosition",
      "type": "\"end\" | \"start\"",
      "defaultValue": "'end'",
      "description": "Side pane position."
    },
    {
      "name": "sideWidth",
      "type": "string | number",
      "defaultValue": "'16rem'",
      "description": "Side pane width."
    },
    {
      "name": "showSide",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Whether the side pane is visible."
    },
    {
      "name": "equalSplit",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Whether main and side share the width equally."
    },
    {
      "name": "stackBelow",
      "type": "number",
      "defaultValue": "900",
      "description": "Viewport width below which the layout stacks."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Extra class name."
    }
  ],
  "ColumnLayout": [
    {
      "name": "layout",
      "type": "ColumnLayoutMode",
      "defaultValue": "'two-mid'",
      "description": "Layout."
    },
    {
      "name": "start",
      "type": "ReactNode",
      "description": "Start."
    },
    {
      "name": "mid",
      "type": "ReactNode",
      "description": "Mid."
    },
    {
      "name": "end",
      "type": "ReactNode",
      "description": "End."
    }
  ],
  "DetailPage": [
    {
      "name": "title",
      "type": "string",
      "description": "Heading or title."
    },
    {
      "name": "subtitle",
      "type": "string",
      "description": "Secondary line under the title."
    },
    {
      "name": "header",
      "type": "ReactNode",
      "description": "Header content."
    },
    {
      "name": "sections",
      "type": "DetailPageSection[]",
      "description": "Sections."
    }
  ],
  "Form": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "columns",
      "type": "1 | 2 | 3",
      "defaultValue": "1",
      "description": "Columns."
    },
    {
      "name": "errors",
      "type": "Record<string, ReactNode>",
      "description": "Field errors keyed by FormItem name."
    },
    {
      "name": "onSubmit",
      "type": "((event: FormEvent<HTMLFormElement>) => void)",
      "description": "Called when the form is submitted. Default submit is prevented."
    }
  ],
  "FormGroup": [
    {
      "name": "title",
      "type": "string",
      "description": "Heading or title."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "FormItem": [
    {
      "name": "label",
      "type": "string",
      "description": "Visible or accessible label."
    },
    {
      "name": "name",
      "type": "string",
      "description": "Field or icon name."
    },
    {
      "name": "required",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Required."
    },
    {
      "name": "hint",
      "type": "ReactNode",
      "description": "Hint."
    },
    {
      "name": "error",
      "type": "ReactNode",
      "description": "Error."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "CardHeader": [
    {
      "name": "title",
      "type": "ReactNode",
      "description": "Heading or title."
    },
    {
      "name": "subtitle",
      "type": "ReactNode",
      "description": "Secondary line under the title."
    },
    {
      "name": "avatar",
      "type": "ReactNode",
      "description": "Avatar."
    },
    {
      "name": "action",
      "type": "ReactNode",
      "description": "Action."
    }
  ],
  "Pagination": [
    {
      "name": "page",
      "type": "number",
      "description": "Page."
    },
    {
      "name": "count",
      "type": "number",
      "description": "Count."
    },
    {
      "name": "onChange",
      "type": "(page: number) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "labels",
      "type": "PaginationLabels",
      "description": "Optional translated strings for visible and accessible labels."
    }
  ],
  "PasswordInput": [
    {
      "name": "preventAutofill",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Prevent Autofill."
    },
    {
      "name": "showLabel",
      "type": "string",
      "defaultValue": "'Show password'",
      "description": "Show Label."
    },
    {
      "name": "hideLabel",
      "type": "string",
      "defaultValue": "'Hide password'",
      "description": "Hide Label."
    }
  ],
  "Popover": [
    {
      "name": "open",
      "type": "boolean",
      "description": "Whether the control is open."
    },
    {
      "name": "anchor",
      "type": "ReactNode",
      "description": "Anchor."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "onClose",
      "type": "(() => void)",
      "description": "Called when the overlay should close."
    }
  ],
  "Portal": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "container",
      "type": "Element | DocumentFragment | null",
      "description": "Container."
    }
  ],
  "LinearProgress": [
    {
      "name": "value",
      "type": "number",
      "description": "Current value."
    },
    {
      "name": "label",
      "type": "string",
      "defaultValue": "'Loading'",
      "description": "Visible or accessible label."
    }
  ],
  "PromptModal": [
    {
      "name": "open",
      "type": "boolean",
      "description": "Whether the control is open."
    },
    {
      "name": "title",
      "type": "string",
      "description": "Heading or title."
    },
    {
      "name": "label",
      "type": "string",
      "description": "Visible or accessible label."
    },
    {
      "name": "placeholder",
      "type": "string",
      "description": "Hint shown when the field is empty."
    },
    {
      "name": "initialValue",
      "type": "string",
      "defaultValue": "''",
      "description": "Initial Value."
    },
    {
      "name": "confirmLabel",
      "type": "string",
      "defaultValue": "'Confirm'",
      "description": "Confirm Label."
    },
    {
      "name": "cancelLabel",
      "type": "string",
      "defaultValue": "'Cancel'",
      "description": "Cancel Label."
    },
    {
      "name": "hint",
      "type": "string",
      "description": "Hint."
    },
    {
      "name": "multiline",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Multiline."
    },
    {
      "name": "inputType",
      "type": "\"text\" | \"password\"",
      "defaultValue": "'text'",
      "description": "Input Type."
    },
    {
      "name": "onConfirm",
      "type": "(value: string) => void",
      "description": "Called on confirm."
    },
    {
      "name": "onCancel",
      "type": "() => void",
      "description": "Called on cancel."
    }
  ],
  "Radio": [
    {
      "name": "label",
      "type": "ReactNode",
      "description": "Visible or accessible label."
    }
  ],
  "RadioGroup": [
    {
      "name": "name",
      "type": "string",
      "description": "Field or icon name."
    },
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "options",
      "type": "RadioOption[]",
      "description": "Available options."
    },
    {
      "name": "onChange",
      "type": "(value: string) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "direction",
      "type": "\"row\" | \"column\"",
      "defaultValue": "'column'",
      "description": "Direction."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Extra class name."
    }
  ],
  "RangeSlider": [
    {
      "name": "value",
      "type": "[number, number]",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: [number, number]) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "min",
      "type": "number",
      "defaultValue": "0",
      "description": "Lowest allowed value."
    },
    {
      "name": "max",
      "type": "number",
      "defaultValue": "100",
      "description": "Highest allowed value."
    },
    {
      "name": "step",
      "type": "number",
      "defaultValue": "1",
      "description": "Increment between values."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables the control."
    },
    {
      "name": "label",
      "type": "string",
      "description": "Visible or accessible label."
    }
  ],
  "Rating": [
    {
      "name": "value",
      "type": "number",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "((value: number) => void)",
      "description": "Called when the value changes."
    },
    {
      "name": "max",
      "type": "number",
      "defaultValue": "5",
      "description": "Highest allowed value."
    },
    {
      "name": "readOnly",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Read Only."
    },
    {
      "name": "label",
      "type": "string",
      "defaultValue": "'Rating'",
      "description": "Visible or accessible label."
    }
  ],
  "ScrollArea": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "height",
      "type": "string | number",
      "description": "Height."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Extra class name."
    }
  ],
  "ScrollToTopButton": [
    {
      "name": "threshold",
      "type": "number",
      "defaultValue": "320",
      "description": "Threshold."
    }
  ],
  "Search": [
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: string) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "onSearch",
      "type": "((value: string) => void)",
      "description": "Called on search."
    },
    {
      "name": "onSelect",
      "type": "((item: SearchSuggestion) => void)",
      "description": "Called when an item is selected."
    },
    {
      "name": "suggestions",
      "type": "SearchSuggestion[]",
      "defaultValue": "[]",
      "description": "Suggestions."
    },
    {
      "name": "scopes",
      "type": "SearchScope[]",
      "description": "Scopes."
    },
    {
      "name": "scope",
      "type": "string",
      "description": "Scope."
    },
    {
      "name": "onScopeChange",
      "type": "((scope: string) => void)",
      "description": "Called on scope change."
    },
    {
      "name": "placeholder",
      "type": "string",
      "defaultValue": "'Search'",
      "description": "Hint shown when the field is empty."
    },
    {
      "name": "showMoreLabel",
      "type": "string",
      "defaultValue": "'Show more'",
      "description": "Show More Label."
    },
    {
      "name": "scopeLabel",
      "type": "string",
      "defaultValue": "'Search scope'",
      "description": "Scope Label."
    },
    {
      "name": "maxSuggestions",
      "type": "number",
      "defaultValue": "5",
      "description": "Max Suggestions."
    },
    {
      "name": "onShowMore",
      "type": "(() => void)",
      "description": "Called on show more."
    },
    {
      "name": "id",
      "type": "string",
      "description": "Element id."
    }
  ],
  "SearchableMultiSelect": [
    {
      "name": "id",
      "type": "string",
      "description": "Element id."
    },
    {
      "name": "values",
      "type": "(string | number)[]",
      "description": "Values."
    },
    {
      "name": "onChange",
      "type": "(values: Array<string | number>) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "options",
      "type": "SelectOption[]",
      "description": "Available options."
    },
    {
      "name": "placeholder",
      "type": "string",
      "description": "Hint shown when the field is empty."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables the control."
    },
    {
      "name": "allowCreate",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Allow Create."
    },
    {
      "name": "createLabel",
      "type": "string",
      "defaultValue": "'Add'",
      "description": "Create Label."
    },
    {
      "name": "onCreateOption",
      "type": "((inputValue: string) => void)",
      "description": "Called on create option."
    },
    {
      "name": "labels",
      "type": "(SelectLabels & { create?: string; })",
      "description": "Optional translated strings for visible and accessible labels."
    }
  ],
  "SearchableSelect": [
    {
      "name": "options",
      "type": "SelectOption[]",
      "description": "Available options."
    },
    {
      "name": "placeholder",
      "type": "string",
      "description": "Hint shown when the field is empty."
    },
    {
      "name": "emptyText",
      "type": "string",
      "description": "Empty Text."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables the control."
    },
    {
      "name": "autoSelectSingleOption",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Auto Select Single Option."
    },
    {
      "name": "editable",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Editable."
    },
    {
      "name": "freeSolo",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Free Solo."
    },
    {
      "name": "inline",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Inline."
    },
    {
      "name": "multiple",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Multiple."
    },
    {
      "name": "filter",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Filter."
    },
    {
      "name": "labels",
      "type": "SelectLabels",
      "description": "Optional translated strings for visible and accessible labels."
    },
    {
      "name": "id",
      "type": "string",
      "description": "Element id."
    },
    {
      "name": "value",
      "type": "\"\" | T | T[]",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "((value: T | \"\") => void) | ((value: T[]) => void)",
      "description": "Called when the value changes."
    }
  ],
  "SegmentedTagBadge": [
    {
      "name": "name",
      "type": "string",
      "description": "Field or icon name."
    },
    {
      "name": "color",
      "type": "string | null",
      "description": "Color."
    }
  ],
  "AppHeader": [
    {
      "name": "title",
      "type": "string",
      "description": "Heading or title."
    },
    {
      "name": "logo",
      "type": "ReactNode",
      "description": "Logo."
    },
    {
      "name": "search",
      "type": "ReactNode",
      "description": "Search."
    },
    {
      "name": "notifications",
      "type": "ReactNode",
      "description": "Notifications."
    },
    {
      "name": "notificationCount",
      "type": "number",
      "defaultValue": "0",
      "description": "Notification Count."
    },
    {
      "name": "appSwitcher",
      "type": "ReactNode",
      "description": "App Switcher."
    },
    {
      "name": "userMenu",
      "type": "ReactNode",
      "description": "User Menu."
    },
    {
      "name": "actions",
      "type": "ReactNode",
      "description": "Action controls."
    }
  ],
  "AppSwitcher": [
    {
      "name": "items",
      "type": "{ id: string; title: string; subtitle?: string; onClick?: () => void; }[]",
      "description": "Items to render."
    }
  ],
  "UserMenu": [
    {
      "name": "name",
      "type": "string",
      "description": "Field or icon name."
    },
    {
      "name": "subtitle",
      "type": "string",
      "description": "Secondary line under the title."
    },
    {
      "name": "items",
      "type": "{ id: string; label: string; onClick?: () => void; }[]",
      "description": "Items to render."
    }
  ],
  "NavigationLayout": [
    {
      "name": "navigation",
      "type": "ReactNode",
      "description": "Navigation slot content."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "defaultOpen",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Initial expanded state."
    },
    {
      "name": "open",
      "type": "boolean",
      "description": "Whether the control is open."
    },
    {
      "name": "onOpenChange",
      "type": "((open: boolean) => void)",
      "description": "Called on open change."
    }
  ],
  "Sidebar": [
    {
      "name": "items",
      "type": "SidebarItem[]",
      "description": "Items to render."
    },
    {
      "name": "brand",
      "type": "ReactNode",
      "defaultValue": "'TSUI'",
      "description": "Brand."
    },
    {
      "name": "logo",
      "type": "ReactNode",
      "description": "Logo."
    },
    {
      "name": "header",
      "type": "ReactNode",
      "description": "Header content."
    },
    {
      "name": "toolbar",
      "type": "ReactNode",
      "description": "Content between the header and the item list."
    },
    {
      "name": "footer",
      "type": "ReactNode",
      "description": "Footer."
    },
    {
      "name": "pinned",
      "type": "boolean",
      "description": "Whether the header stays expanded."
    },
    {
      "name": "defaultPinned",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Initial pin state."
    },
    {
      "name": "persistKey",
      "type": "string | false",
      "defaultValue": "'tsui.sidebar.pinned'",
      "description": "localStorage key used to restore column, density, and sort preferences."
    },
    {
      "name": "onPinnedChange",
      "type": "((pinned: boolean) => void)",
      "description": "Called on pinned change."
    },
    {
      "name": "pinLabel",
      "type": "string",
      "defaultValue": "'Pin menu'",
      "description": "Pin Label."
    },
    {
      "name": "unpinLabel",
      "type": "string",
      "defaultValue": "'Unpin menu'",
      "description": "Unpin Label."
    },
    {
      "name": "defaultGroupsOpen",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Default Groups Open."
    }
  ],
  "Skeleton": [
    {
      "name": "variant",
      "type": "\"circular\" | \"rect\" | \"text\"",
      "defaultValue": "'rect'",
      "description": "Visual variant."
    },
    {
      "name": "width",
      "type": "string | number",
      "description": "Width."
    },
    {
      "name": "height",
      "type": "string | number",
      "description": "Height."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Extra class name."
    }
  ],
  "Slider": [
    {
      "name": "value",
      "type": "number",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: number) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "min",
      "type": "number",
      "defaultValue": "0",
      "description": "Lowest allowed value."
    },
    {
      "name": "max",
      "type": "number",
      "defaultValue": "100",
      "description": "Highest allowed value."
    },
    {
      "name": "step",
      "type": "number",
      "defaultValue": "1",
      "description": "Increment between values."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables the control."
    },
    {
      "name": "label",
      "type": "string",
      "description": "Visible or accessible label."
    }
  ],
  "SpeedDial": [
    {
      "name": "label",
      "type": "string",
      "defaultValue": "'Actions'",
      "description": "Visible or accessible label."
    },
    {
      "name": "icon",
      "type": "ReactNode",
      "description": "Icon."
    },
    {
      "name": "actions",
      "type": "SpeedDialAction[]",
      "description": "Action controls."
    },
    {
      "name": "anchor",
      "type": "\"inline\" | \"end\"",
      "defaultValue": "'inline'",
      "description": "Anchor."
    }
  ],
  "Stepper": [
    {
      "name": "steps",
      "type": "StepperStep[]",
      "description": "Steps."
    },
    {
      "name": "activeStep",
      "type": "number",
      "description": "Active Step."
    },
    {
      "name": "onStepClick",
      "type": "((index: number) => void)",
      "description": "Called on step click."
    },
    {
      "name": "orientation",
      "type": "StepperOrientation",
      "defaultValue": "'horizontal'",
      "description": "Orientation."
    },
    {
      "name": "linear",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Linear."
    }
  ],
  "Switch": [
    {
      "name": "label",
      "type": "ReactNode",
      "description": "Visible or accessible label."
    }
  ],
  "TableView": [
    {
      "name": "columns",
      "type": "TableColumn<T>[]",
      "description": "Columns."
    },
    {
      "name": "rows",
      "type": "T[]",
      "description": "Rows."
    },
    {
      "name": "emptyMessage",
      "type": "ReactNode",
      "description": "Empty Message."
    },
    {
      "name": "selectable",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Selectable."
    },
    {
      "name": "selectedIds",
      "type": "string[]",
      "description": "Selected Ids."
    },
    {
      "name": "onSelectedIdsChange",
      "type": "((ids: string[]) => void)",
      "description": "Called on selected ids change."
    },
    {
      "name": "onRowClick",
      "type": "((row: T) => void)",
      "description": "Called on row click."
    },
    {
      "name": "onCellChange",
      "type": "((row: T, columnId: string, value: string) => void)",
      "description": "Called on cell change."
    },
    {
      "name": "growing",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Growing."
    },
    {
      "name": "growStep",
      "type": "number",
      "defaultValue": "10",
      "description": "Grow Step."
    },
    {
      "name": "virtualize",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Virtualize."
    },
    {
      "name": "height",
      "type": "number",
      "defaultValue": "360",
      "description": "Height."
    },
    {
      "name": "rowHeight",
      "type": "number",
      "description": "Row Height."
    },
    {
      "name": "density",
      "type": "TableDensity",
      "defaultValue": "'comfy'",
      "description": "Row density. compact tightens padding; comfy is the default."
    },
    {
      "name": "toolbar",
      "type": "ReactNode",
      "description": "Content between the header and the item list."
    },
    {
      "name": "sort",
      "type": "TableSort | null",
      "description": "Sort."
    },
    {
      "name": "onSortChange",
      "type": "((sort: TableSort | null) => void)",
      "description": "Called on sort change."
    },
    {
      "name": "getRowMeta",
      "type": "((row: T) => TableRowMeta)",
      "description": "Get Row Meta."
    },
    {
      "name": "footer",
      "type": "Partial<Record<string, ReactNode>>",
      "description": "Footer."
    },
    {
      "name": "isRowSelectable",
      "type": "((row: T) => boolean)",
      "description": "Is Row Selectable."
    },
    {
      "name": "onColumnResize",
      "type": "((columnId: string, width: number) => void)",
      "description": "Called on column resize."
    },
    {
      "name": "onColumnResizeEnd",
      "type": "((columnId: string, width: number) => void)",
      "description": "Called on column resize end."
    },
    {
      "name": "labels",
      "type": "TableLabels",
      "description": "Optional translated strings for visible and accessible labels."
    }
  ],
  "Table": [
    {
      "name": "columns",
      "type": "TableColumn<T>[]",
      "description": "Columns."
    },
    {
      "name": "rows",
      "type": "T[]",
      "description": "Rows."
    },
    {
      "name": "emptyMessage",
      "type": "ReactNode",
      "description": "Empty Message."
    },
    {
      "name": "selectable",
      "type": "boolean",
      "description": "Selectable."
    },
    {
      "name": "selectedIds",
      "type": "string[]",
      "description": "Selected Ids."
    },
    {
      "name": "onSelectedIdsChange",
      "type": "((ids: string[]) => void)",
      "description": "Called on selected ids change."
    },
    {
      "name": "onRowClick",
      "type": "((row: T) => void)",
      "description": "Called on row click."
    },
    {
      "name": "onCellChange",
      "type": "((row: T, columnId: string, value: string) => void)",
      "description": "Called on cell change."
    },
    {
      "name": "growing",
      "type": "boolean",
      "description": "Growing."
    },
    {
      "name": "growStep",
      "type": "number",
      "description": "Grow Step."
    },
    {
      "name": "virtualize",
      "type": "boolean",
      "description": "Virtualize."
    },
    {
      "name": "height",
      "type": "number",
      "description": "Height."
    },
    {
      "name": "rowHeight",
      "type": "number",
      "description": "Row Height."
    },
    {
      "name": "getRowMeta",
      "type": "((row: T) => TableRowMeta)",
      "description": "Get Row Meta."
    },
    {
      "name": "footer",
      "type": "Partial<Record<string, ReactNode>>",
      "description": "Footer."
    },
    {
      "name": "isRowSelectable",
      "type": "((row: T) => boolean)",
      "description": "Is Row Selectable."
    },
    {
      "name": "onColumnResize",
      "type": "((columnId: string, width: number) => void)",
      "description": "Called on column resize."
    },
    {
      "name": "density",
      "type": "TableDensity",
      "description": "Row density. compact tightens padding; comfy is the default."
    },
    {
      "name": "defaultDensity",
      "type": "TableDensity",
      "description": "Default Density."
    },
    {
      "name": "onDensityChange",
      "type": "((density: TableDensity) => void)",
      "description": "Called on density change."
    },
    {
      "name": "densityControl",
      "type": "boolean",
      "description": "Shows the Comfy and Compact toggle."
    },
    {
      "name": "columnPicker",
      "type": "boolean",
      "description": "Shows the column visibility menu."
    },
    {
      "name": "hiddenColumnIds",
      "type": "string[]",
      "description": "Controlled list of hidden column ids."
    },
    {
      "name": "defaultHiddenColumnIds",
      "type": "string[]",
      "description": "Initially hidden column ids."
    },
    {
      "name": "onHiddenColumnIdsChange",
      "type": "((ids: string[]) => void)",
      "description": "Called on hidden column ids change."
    },
    {
      "name": "labels",
      "type": "TableLabels",
      "description": "Optional translated strings for visible and accessible labels."
    },
    {
      "name": "searchable",
      "type": "boolean",
      "description": "Searchable."
    },
    {
      "name": "pageSize",
      "type": "number",
      "description": "Page Size."
    },
    {
      "name": "searchPlaceholder",
      "type": "string",
      "description": "Search Placeholder."
    },
    {
      "name": "getSearchText",
      "type": "((row: T) => string)",
      "description": "Get Search Text."
    },
    {
      "name": "groupBy",
      "type": "((row: T) => string)",
      "description": "Group By."
    },
    {
      "name": "onRowsChange",
      "type": "((rows: T[]) => void)",
      "description": "Called on rows change."
    },
    {
      "name": "getChildren",
      "type": "((row: T) => T[])",
      "description": "Get Children."
    },
    {
      "name": "aggregations",
      "type": "Partial<Record<string, GridAggregate>>",
      "description": "Aggregations."
    },
    {
      "name": "defaultExpandedIds",
      "type": "string[]",
      "description": "Default Expanded Ids."
    },
    {
      "name": "exportable",
      "type": "boolean",
      "description": "Exportable."
    },
    {
      "name": "persistKey",
      "type": "string",
      "description": "localStorage key used to restore column, density, and sort preferences."
    },
    {
      "name": "preferences",
      "type": "TablePreferences",
      "description": "Controlled table preferences."
    },
    {
      "name": "defaultPreferences",
      "type": "TablePreferences",
      "description": "Initial uncontrolled table preferences."
    },
    {
      "name": "onPreferencesChange",
      "type": "((preferences: TablePreferences) => void)",
      "description": "Called when table preferences change."
    }
  ],
  "TableDensityToggle": [
    {
      "name": "density",
      "type": "TableDensity",
      "description": "Row density. compact tightens padding; comfy is the default."
    },
    {
      "name": "onChange",
      "type": "(density: TableDensity) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "labels",
      "type": "TableLabels",
      "description": "Optional translated strings for visible and accessible labels."
    }
  ],
  "TableColumnPicker": [
    {
      "name": "columns",
      "type": "TableColumnOption[]",
      "description": "Columns."
    },
    {
      "name": "hiddenColumnIds",
      "type": "string[]",
      "description": "Controlled list of hidden column ids."
    },
    {
      "name": "onToggle",
      "type": "(columnId: string, hide: boolean) => void",
      "description": "Called on toggle."
    },
    {
      "name": "onPin",
      "type": "((columnId: string) => void)",
      "description": "Called on pin."
    },
    {
      "name": "onMove",
      "type": "((columnId: string, delta: number) => void)",
      "description": "Called on move."
    },
    {
      "name": "labels",
      "type": "TableLabels",
      "description": "Optional translated strings for visible and accessible labels."
    }
  ],
  "Tabs": [
    {
      "name": "tabs",
      "type": "Tab[]",
      "description": "Tabs."
    },
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "((id: string) => void)",
      "description": "Called when the value changes."
    }
  ],
  "TabPanel": [
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "active",
      "type": "string",
      "description": "Active."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "Terminal": [
    {
      "name": "welcome",
      "type": "string",
      "defaultValue": "'TSUI terminal. Type help.'",
      "description": "Welcome."
    },
    {
      "name": "prompt",
      "type": "string",
      "defaultValue": "'$'",
      "description": "Prompt."
    },
    {
      "name": "onCommand",
      "type": "(command: string) => string | Promise<string>",
      "description": "Called on command."
    }
  ],
  "TextArea": [
    {
      "name": "invalid",
      "type": "boolean",
      "description": "Invalid."
    },
    {
      "name": "autoResize",
      "type": "boolean",
      "description": "Auto Resize."
    }
  ],
  "TextBox": [
    {
      "name": "invalid",
      "type": "boolean",
      "description": "Invalid."
    },
    {
      "name": "prefix",
      "type": "ReactNode",
      "description": "Prefix."
    },
    {
      "name": "suffix",
      "type": "ReactNode",
      "description": "Suffix."
    }
  ],
  "TimeClock": [
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: string) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "min",
      "type": "string",
      "description": "Lowest allowed value."
    },
    {
      "name": "max",
      "type": "string",
      "description": "Highest allowed value."
    },
    {
      "name": "hour12",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Hour12."
    }
  ],
  "DigitalClock": [
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: string) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "min",
      "type": "string",
      "description": "Lowest allowed value."
    },
    {
      "name": "max",
      "type": "string",
      "description": "Highest allowed value."
    },
    {
      "name": "minuteStep",
      "type": "number",
      "defaultValue": "5",
      "description": "Minute Step."
    }
  ],
  "TimePicker": [
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: string) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "variant",
      "type": "TimePickerVariant",
      "defaultValue": "'field'",
      "description": "Visual variant."
    },
    {
      "name": "min",
      "type": "string",
      "description": "Lowest allowed value."
    },
    {
      "name": "max",
      "type": "string",
      "description": "Highest allowed value."
    },
    {
      "name": "hour12",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Hour12."
    },
    {
      "name": "minuteStep",
      "type": "number",
      "description": "Minute Step."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "description": "Disables the control."
    },
    {
      "name": "id",
      "type": "string",
      "description": "Element id."
    },
    {
      "name": "invalid",
      "type": "boolean",
      "description": "Invalid."
    }
  ],
  "ToastProvider": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "ToggleButton": [
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "selected",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Selected."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables the control."
    },
    {
      "name": "onClick",
      "type": "((value: string) => void)",
      "description": "Click handler."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "ToggleButtonGroup": [
    {
      "name": "value",
      "type": "string | string[]",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: string | string[]) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "exclusive",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Exclusive."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "Toolbar": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    },
    {
      "name": "overflow",
      "type": "ReactNode",
      "description": "Content shown in the overflow menu."
    }
  ],
  "ToolbarSelect": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "SplitButton": [
    {
      "name": "label",
      "type": "ReactNode",
      "description": "Visible or accessible label."
    },
    {
      "name": "onClick",
      "type": "(() => void)",
      "description": "Click handler."
    },
    {
      "name": "items",
      "type": "{ id: string; label: string; onClick?: () => void; }[]",
      "description": "Items to render."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables the control."
    }
  ],
  "SplitterLayout": [
    {
      "name": "start",
      "type": "ReactNode",
      "description": "Start."
    },
    {
      "name": "end",
      "type": "ReactNode",
      "description": "End."
    },
    {
      "name": "orientation",
      "type": "\"horizontal\" | \"vertical\"",
      "defaultValue": "'horizontal'",
      "description": "Orientation."
    },
    {
      "name": "defaultSize",
      "type": "number",
      "defaultValue": "40",
      "description": "Default Size."
    }
  ],
  "TransferList": [
    {
      "name": "left",
      "type": "TransferItem[]",
      "description": "Left."
    },
    {
      "name": "right",
      "type": "TransferItem[]",
      "description": "Right."
    },
    {
      "name": "leftTitle",
      "type": "string",
      "defaultValue": "'Available'",
      "description": "Left Title."
    },
    {
      "name": "rightTitle",
      "type": "string",
      "defaultValue": "'Selected'",
      "description": "Right Title."
    },
    {
      "name": "onChange",
      "type": "(next: { left: TransferItem[]; right: TransferItem[]; }) => void",
      "description": "Called when the value changes."
    }
  ],
  "TreeView": [
    {
      "name": "nodes",
      "type": "TreeNode[]",
      "description": "Nodes."
    },
    {
      "name": "defaultExpandedIds",
      "type": "string[]",
      "description": "Default Expanded Ids."
    },
    {
      "name": "selectedId",
      "type": "string",
      "description": "Selected Id."
    },
    {
      "name": "onSelect",
      "type": "((id: string) => void)",
      "description": "Called when an item is selected."
    },
    {
      "name": "collapseLabel",
      "type": "string",
      "description": "Collapse Label."
    },
    {
      "name": "expandLabel",
      "type": "string",
      "description": "Expand Label."
    }
  ],
  "Typography": [
    {
      "name": "variant",
      "type": "TypographyVariant",
      "defaultValue": "'body'",
      "description": "Visual variant."
    },
    {
      "name": "as",
      "type": "ElementType",
      "description": "As."
    },
    {
      "name": "muted",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Muted."
    },
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "ValidationList": [
    {
      "name": "items",
      "type": "ValidationListItem[]",
      "description": "Items to render."
    },
    {
      "name": "emptyLabel",
      "type": "string",
      "defaultValue": "'No messages'",
      "description": "Empty Label."
    }
  ],
  "ValidationListButton": [
    {
      "name": "count",
      "type": "number",
      "description": "Count."
    },
    {
      "name": "onClick",
      "type": "() => void",
      "description": "Click handler."
    }
  ],
  "WhatsNewModal": [
    {
      "name": "open",
      "type": "boolean",
      "description": "Whether the control is open."
    },
    {
      "name": "mode",
      "type": "\"delta\" | \"full\"",
      "description": "Mode."
    },
    {
      "name": "currentVersion",
      "type": "string",
      "description": "Current Version."
    },
    {
      "name": "entries",
      "type": "WhatsNewEntry[]",
      "description": "Entries."
    },
    {
      "name": "onClose",
      "type": "() => void",
      "description": "Called when the overlay should close."
    },
    {
      "name": "acknowledgeOnClose",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Acknowledge On Close."
    },
    {
      "name": "acknowledging",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Acknowledging."
    }
  ],
  "Wizard": [
    {
      "name": "steps",
      "type": "WizardStep[]",
      "description": "Steps."
    },
    {
      "name": "activeStep",
      "type": "number",
      "description": "Active Step."
    },
    {
      "name": "onStepChange",
      "type": "(step: number) => void",
      "description": "Called on step change."
    },
    {
      "name": "onFinish",
      "type": "(() => void)",
      "description": "Called on finish."
    },
    {
      "name": "nextLabel",
      "type": "string",
      "defaultValue": "'Next'",
      "description": "Next Label."
    },
    {
      "name": "backLabel",
      "type": "string",
      "defaultValue": "'Back'",
      "description": "Back Label."
    },
    {
      "name": "finishLabel",
      "type": "string",
      "defaultValue": "'Finish'",
      "description": "Finish Label."
    },
    {
      "name": "linear",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Linear."
    }
  ],
  "GanttChart": [
    {
      "name": "items",
      "type": "GanttItem[]",
      "description": "Items to render."
    },
    {
      "name": "scale",
      "type": "GanttScale",
      "description": "Scale."
    },
    {
      "name": "scales",
      "type": "GanttScale[]",
      "defaultValue": "['day', 'week', 'month', 'custom']",
      "description": "Scales."
    },
    {
      "name": "rangeStart",
      "type": "string",
      "description": "Range Start."
    },
    {
      "name": "rangeEnd",
      "type": "string",
      "description": "Range End."
    },
    {
      "name": "editable",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Editable."
    },
    {
      "name": "showToolbar",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Show Toolbar."
    },
    {
      "name": "onItemsChange",
      "type": "((items: GanttItem[]) => void)",
      "description": "Called on items change."
    },
    {
      "name": "onItemClick",
      "type": "((item: GanttItem) => void)",
      "description": "Called on item click."
    },
    {
      "name": "onItemMove",
      "type": "((item: GanttItem, items: GanttItem[]) => void)",
      "description": "Called on item move."
    },
    {
      "name": "onItemResize",
      "type": "((item: GanttItem, edge: \"start\" | \"end\", items: GanttItem[]) => void)",
      "description": "Called on item resize."
    },
    {
      "name": "labels",
      "type": "GanttChartLabels",
      "description": "Optional translated strings for visible and accessible labels."
    }
  ],
  "KanbanBoard": [
    {
      "name": "columns",
      "type": "KanbanColumn[]",
      "description": "Columns."
    },
    {
      "name": "items",
      "type": "KanbanItem[]",
      "description": "Items to render."
    },
    {
      "name": "filters",
      "type": "KanbanFilterDef[]",
      "defaultValue": "[]",
      "description": "Filters."
    },
    {
      "name": "showToolbar",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Show Toolbar."
    },
    {
      "name": "showColumnPicker",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Show Column Picker."
    },
    {
      "name": "canDrag",
      "type": "((item: KanbanItem) => boolean)",
      "description": "Can Drag."
    },
    {
      "name": "renderCard",
      "type": "((item: KanbanItem) => ReactNode)",
      "description": "Render Card."
    },
    {
      "name": "onItemMove",
      "type": "((payload: KanbanMovePayload) => void)",
      "description": "Called on item move."
    },
    {
      "name": "onItemClick",
      "type": "((item: KanbanItem) => void)",
      "description": "Called on item click."
    },
    {
      "name": "onFilterChange",
      "type": "((filterId: string, value: unknown, values: KanbanFilterValues) => void)",
      "description": "Called on filter change."
    },
    {
      "name": "onColumnVisibilityChange",
      "type": "((hiddenColumnIds: string[], visibleColumnIds: string[]) => void)",
      "description": "Called on column visibility change."
    },
    {
      "name": "labels",
      "type": "KanbanBoardLabels",
      "description": "Optional translated strings for visible and accessible labels."
    }
  ],
  "MarkdownEditor": [
    {
      "name": "value",
      "type": "string",
      "description": "Current value."
    },
    {
      "name": "onChange",
      "type": "(value: string) => void",
      "description": "Called when the value changes."
    },
    {
      "name": "readOnly",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Read Only."
    },
    {
      "name": "placeholder",
      "type": "string",
      "defaultValue": "'Write Markdown…'",
      "description": "Hint shown when the field is empty."
    },
    {
      "name": "compact",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Compact."
    },
    {
      "name": "mode",
      "type": "MarkdownEditorMode",
      "description": "Mode."
    },
    {
      "name": "defaultMode",
      "type": "MarkdownEditorMode",
      "description": "Default Mode."
    },
    {
      "name": "onModeChange",
      "type": "((mode: MarkdownEditorMode) => void)",
      "description": "Called on mode change."
    },
    {
      "name": "onUpload",
      "type": "((file: File) => Promise<{ url: string; name: string; }>)",
      "description": "Called on upload."
    },
    {
      "name": "labels",
      "type": "MarkdownEditorLabels",
      "description": "Optional translated strings for visible and accessible labels."
    },
    {
      "name": "renderOptions",
      "type": "MarkdownRenderOptions",
      "description": "Render Options."
    }
  ],
  "MarkdownPreview": [
    {
      "name": "markdown",
      "type": "string",
      "description": "Markdown."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Extra class name."
    },
    {
      "name": "renderOptions",
      "type": "MarkdownRenderOptions",
      "description": "Render Options."
    }
  ],
  "Scheduler": [
    {
      "name": "events",
      "type": "SchedulerEvent[]",
      "description": "Events."
    },
    {
      "name": "view",
      "type": "\"week\" | \"month\"",
      "defaultValue": "'month'",
      "description": "View."
    },
    {
      "name": "onEventClick",
      "type": "((event: SchedulerEvent) => void)",
      "description": "Called on event click."
    }
  ],
  "ColorVisionPicker": [
    {
      "name": "mode",
      "type": "ColorVisionMode",
      "description": "Mode."
    },
    {
      "name": "onChange",
      "type": "(mode: ColorVisionMode) => void",
      "description": "Called when the value changes."
    }
  ],
  "ThemeModePicker": [
    {
      "name": "mode",
      "type": "ThemeMode",
      "description": "Mode."
    },
    {
      "name": "onChange",
      "type": "(mode: ThemeMode) => void",
      "description": "Called when the value changes."
    }
  ],
  "ThemePalettePicker": [
    {
      "name": "palette",
      "type": "ThemePalette",
      "description": "Palette."
    },
    {
      "name": "onChange",
      "type": "(palette: ThemePalette) => void",
      "description": "Called when the value changes."
    }
  ],
  "ThemeProvider": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Nested content."
    }
  ],
  "Timeline": [
    {
      "name": "items",
      "type": "TimelineItem[]",
      "description": "Items to render."
    },
    {
      "name": "onItemClick",
      "type": "((item: TimelineItem) => void)",
      "description": "Called on item click."
    }
  ]
};
