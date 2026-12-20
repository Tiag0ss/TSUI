import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ColorVisionPicker } from '../theme/ColorVisionPicker';
import { ThemeModePicker } from '../theme/ThemeModePicker';
import { ThemePalettePicker } from '../theme/ThemePalettePicker';
import { useTheme } from '../theme/ThemeProvider';
import { Button } from './Button';
import { Checkbox } from './Checkbox';
import { List, ListItemButton } from './List';
import { Modal } from './Modal';
import { SearchableSelect } from './SearchableSelect';
import { Tabs, TabPanel } from './Tabs';
import { TextBox } from './TextBox';

export function ActionSheet({
  open,
  title = 'Actions',
  actions,
  onClose,
}: {
  open: boolean;
  title?: string;
  actions: Array<{ id: string; label: string; danger?: boolean; onClick?: () => void }>;
  onClose: () => void;
}) {
  if (!open || typeof document === 'undefined') return null;
  return createPortal(
    <div className="tsui-overlay tsui-overlay-bottom" onClick={onClose}>
      <div className="tsui-action-sheet" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
        <strong>{title}</strong>
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            className={action.danger ? 'is-danger' : ''}
            onClick={() => {
              action.onClick?.();
              onClose();
            }}
          >
            {action.label}
          </button>
        ))}
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </div>,
    document.body
  );
}

export type SelectDialogItem = {
  id: string;
  title: string;
  description?: string;
};

export function SelectDialog({
  open,
  title = 'Select',
  items,
  multiple = false,
  selectedIds,
  onConfirm,
  onClose,
}: {
  open: boolean;
  title?: string;
  items: SelectDialogItem[];
  multiple?: boolean;
  selectedIds?: string[];
  onConfirm: (ids: string[]) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string[]>(selectedIds ?? []);
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter(
      (item) => item.title.toLowerCase().includes(needle) || (item.description ?? '').toLowerCase().includes(needle)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) setSelected(selectedIds ?? []);
  }, [open, selectedIds]);

  return (
    <Modal
      open={open}
      title={title}
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              onConfirm(selected);
              onClose();
            }}
          >
            Select
          </Button>
        </>
      }
    >
      <TextBox value={query} placeholder="Search" onChange={(event) => setQuery(event.target.value)} />
      <List>
        {filtered.map((item) => (
          <ListItemButton
            key={item.id}
            selected={selected.includes(item.id)}
            onClick={() => {
              setSelected((current) => {
                if (!multiple) return [item.id];
                return current.includes(item.id) ? current.filter((id) => id !== item.id) : [...current, item.id];
              });
            }}
          >
            <span>
              {item.title}
              {item.description ? <small> {item.description}</small> : null}
            </span>
          </ListItemButton>
        ))}
      </List>
    </Modal>
  );
}

export function ViewSettingsDialog({
  open,
  sortFields,
  filterFields,
  groupFields,
  onConfirm,
  onClose,
}: {
  open: boolean;
  sortFields: Array<{ id: string; label: string }>;
  filterFields: Array<{ id: string; label: string; options: string[] }>;
  groupFields: Array<{ id: string; label: string }>;
  onConfirm: (value: { sortBy: string; descending: boolean; filters: Record<string, string>; groupBy: string }) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState('sort');
  const [sortBy, setSortBy] = useState(sortFields[0]?.id ?? '');
  const [descending, setDescending] = useState(false);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [groupBy, setGroupBy] = useState('');

  return (
    <Modal
      open={open}
      title="View settings"
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              onConfirm({ sortBy, descending, filters, groupBy });
              onClose();
            }}
          >
            Apply
          </Button>
        </>
      }
    >
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'sort', label: 'Sort' },
          { id: 'filter', label: 'Filter' },
          { id: 'group', label: 'Group' },
        ]}
      />
      <TabPanel value="sort" active={tab}>
        <SearchableSelect
          value={sortBy}
          options={sortFields.map((field) => ({ value: field.id, label: field.label }))}
          onChange={setSortBy}
        />
        <Checkbox
          checked={descending}
          onChange={(event) => setDescending(event.target.checked)}
          label="Descending"
        />
      </TabPanel>
      <TabPanel value="filter" active={tab}>
        {filterFields.map((field) => (
          <SearchableSelect
            key={field.id}
            value={filters[field.id] ?? ''}
            options={[{ value: '', label: 'Any' }, ...field.options.map((option) => ({ value: option, label: option }))]}
            onChange={(value) => setFilters((current) => ({ ...current, [field.id]: value }))}
          />
        ))}
      </TabPanel>
      <TabPanel value="group" active={tab}>
        <SearchableSelect
          value={groupBy}
          options={[{ value: '', label: 'None' }, ...groupFields.map((field) => ({ value: field.id, label: field.label }))]}
          onChange={setGroupBy}
        />
      </TabPanel>
    </Modal>
  );
}

export function VariantManagement({
  variants,
  value,
  onChange,
  onSave,
}: {
  variants: Array<{ id: string; label: string }>;
  value: string;
  onChange: (id: string) => void;
  onSave?: () => void;
}) {
  return (
    <div className="tsui-variant">
      <SearchableSelect
        value={value}
        options={variants.map((item) => ({ value: item.id, label: item.label }))}
        onChange={onChange}
      />
      {onSave ? (
        <Button variant="secondary" onClick={onSave}>
          Save view
        </Button>
      ) : null}
    </div>
  );
}

export function UserSettingsDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const theme = useTheme();
  return (
    <Modal open={open} title="Settings" onClose={onClose} footer={<Button onClick={onClose}>Done</Button>}>
      <div className="tsui-user-settings">
        <section>
          <h3>Appearance</h3>
          <ThemeModePicker mode={theme.mode} onChange={theme.setMode} />
          <ThemePalettePicker palette={theme.palette} onChange={theme.setPalette} />
          <ColorVisionPicker mode={theme.colorVision} onChange={theme.setColorVision} />
        </section>
      </div>
    </Modal>
  );
}

type BarcodeDetectorLike = {
  detect: (source: CanvasImageSource) => Promise<Array<{ rawValue: string }>>;
};

export function BarcodeScannerDialog({
  open,
  onClose,
  onScan,
}: {
  open: boolean;
  onClose: () => void;
  onScan: (value: string) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState('Starting camera…');

  useEffect(() => {
    if (!open) return;
    let stream: MediaStream | null = null;
    let timer = 0;
    let cancelled = false;

    const start = async () => {
      const Detector = (window as Window & { BarcodeDetector?: new () => BarcodeDetectorLike }).BarcodeDetector;
      if (!Detector) {
        setStatus('Barcode scanning is not available in this browser.');
        return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        const detector = new Detector();
        setStatus('Point the camera at a barcode.');
        timer = window.setInterval(async () => {
          if (!videoRef.current) return;
          const codes = await detector.detect(videoRef.current);
          if (codes[0]?.rawValue) {
            onScan(codes[0].rawValue);
            onClose();
          }
        }, 400);
      } catch {
        setStatus('Camera access was denied.');
      }
    };

    void start();
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [open, onClose, onScan]);

  return (
    <Modal open={open} title="Scan barcode" onClose={onClose} footer={<Button onClick={onClose}>Close</Button>}>
      <div className="tsui-barcode">
        <video ref={videoRef} muted playsInline />
        <p>{status}</p>
      </div>
    </Modal>
  );
}
