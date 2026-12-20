import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Button } from '../components/Button';
import { applySpec, listContinueForLine, MARKDOWN_TOOLBAR, type WrapSpec } from './editorUtils';
import { MarkdownPreview } from './MarkdownPreview';
import type { MarkdownRenderOptions } from './renderMarkdown';

export type MarkdownEditorMode = 'edit' | 'split' | 'preview';

export type MarkdownEditorLabels = {
  edit?: string;
  split?: string;
  preview?: string;
  image?: string;
  uploading?: string;
};

export type MarkdownEditorProps = {
  value: string;
  onChange: (value: string) => void;
  readOnly?: boolean;
  placeholder?: string;
  compact?: boolean;
  mode?: MarkdownEditorMode;
  defaultMode?: MarkdownEditorMode;
  onModeChange?: (mode: MarkdownEditorMode) => void;
  onUpload?: (file: File) => Promise<{ url: string; name: string }>;
  labels?: MarkdownEditorLabels;
  renderOptions?: MarkdownRenderOptions;
};

export function MarkdownEditor({
  value,
  onChange,
  readOnly = false,
  placeholder = 'Write Markdown…',
  compact = false,
  mode: modeProp,
  defaultMode,
  onModeChange,
  onUpload,
  labels,
  renderOptions,
}: MarkdownEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [internalMode, setInternalMode] = useState<MarkdownEditorMode>(
    defaultMode ?? (readOnly ? 'preview' : compact ? 'edit' : 'split')
  );
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const mode = modeProp ?? internalMode;

  const setMode = (next: MarkdownEditorMode) => {
    setInternalMode(next);
    onModeChange?.(next);
  };

  useEffect(() => {
    if (compact && mode === 'split') setMode('edit');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [compact]);

  const insertUpload = async (files: File[]) => {
    if (!onUpload || readOnly) return;
    const images = files.filter((file) => file.type.startsWith('image/'));
    if (!images.length) return;
    setUploading(true);
    try {
      const snippets: string[] = [];
      for (const file of images) {
        const result = await onUpload(file);
        snippets.push(`![${result.name}](${result.url})`);
      }
      const el = textareaRef.current;
      const start = el?.selectionStart ?? value.length;
      const end = el?.selectionEnd ?? value.length;
      const insert = snippets.join('\n');
      onChange(value.slice(0, start) + insert + value.slice(end));
    } finally {
      setUploading(false);
      setDragging(false);
    }
  };

  const runToolbar = (spec: WrapSpec) => {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? 0;
    const end = el?.selectionEnd ?? 0;
    const result = applySpec(value, start, end, spec);
    onChange(result.next);
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(result.selectStart, result.selectEnd);
    });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    const el = event.currentTarget;
    const meta = event.metaKey || event.ctrlKey;
    if (meta && event.key.toLowerCase() === 'b') {
      event.preventDefault();
      runToolbar({ kind: 'wrap', before: '**', after: '**', placeholder: 'bold' });
      return;
    }
    if (meta && event.key.toLowerCase() === 'i') {
      event.preventDefault();
      runToolbar({ kind: 'wrap', before: '*', after: '*', placeholder: 'italic' });
      return;
    }
    if (meta && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      runToolbar({ kind: 'wrap', before: '[', after: '](https://)', placeholder: 'text' });
      return;
    }
    if (event.key !== 'Enter' || event.shiftKey) return;
    const start = el.selectionStart;
    if (start !== el.selectionEnd) return;
    const lineStart = value.lastIndexOf('\n', Math.max(0, start - 1)) + 1;
    const line = value.slice(lineStart, start);
    const action = listContinueForLine(line);
    if (!action) return;
    event.preventDefault();
    if (action.kind === 'exit') {
      const next = value.slice(0, lineStart) + value.slice(start);
      onChange(next);
      requestAnimationFrame(() => el.setSelectionRange(lineStart, lineStart));
      return;
    }
    const next = value.slice(0, start) + action.insert + value.slice(start);
    onChange(next);
    const caret = start + action.insert.length;
    requestAnimationFrame(() => el.setSelectionRange(caret, caret));
  };

  const modes: MarkdownEditorMode[] = readOnly ? ['preview'] : compact ? ['edit', 'preview'] : ['edit', 'split', 'preview'];
  const modeLabel = (item: MarkdownEditorMode) =>
    item === 'edit' ? labels?.edit ?? 'Edit' : item === 'split' ? labels?.split ?? 'Split' : labels?.preview ?? 'Preview';

  return (
    <div className="tsui-md-editor">
      <div className="tsui-md-toolbar">
        {!readOnly
          ? MARKDOWN_TOOLBAR.map((btn) => (
              <Button key={btn.title} variant="toolbar" size="sm" title={btn.title} onClick={() => runToolbar(btn.spec)}>
                {btn.label}
              </Button>
            ))
          : null}
        {!readOnly && onUpload ? (
          <Button variant="toolbar" size="sm" onClick={() => fileRef.current?.click()}>
            {labels?.image ?? 'Image'}
          </Button>
        ) : null}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(event) => {
            const files = Array.from(event.target.files || []);
            event.target.value = '';
            void insertUpload(files);
          }}
        />
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
          {uploading ? <span className="tsui-hint">{labels?.uploading ?? 'Uploading…'}</span> : null}
          {modes.map((item) => (
            <Button
              key={item}
              size="sm"
              variant={mode === item ? 'primary' : 'ghost'}
              onClick={() => setMode(item)}
            >
              {modeLabel(item)}
            </Button>
          ))}
        </div>
      </div>
      <div className={`tsui-md-split ${mode === 'split' && !compact ? '' : 'is-single'}`.trim()}>
        {(mode === 'edit' || mode === 'split') && !readOnly ? (
          <textarea
            ref={textareaRef}
            className="tsui-md-source"
            value={value}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={onKeyDown}
            onPaste={(event) => {
              const files = Array.from(event.clipboardData?.files || []);
              if (files.some((file) => file.type.startsWith('image/'))) {
                event.preventDefault();
                void insertUpload(files);
              }
            }}
            onDragEnter={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              const files = Array.from(event.dataTransfer?.files || []);
              void insertUpload(files);
            }}
            spellCheck
            style={dragging ? { outline: '2px solid var(--tsui-accent)', outlineOffset: -2 } : undefined}
          />
        ) : null}
        {mode === 'preview' || mode === 'split' ? (
          <div className="tsui-md-preview-pane">
            <MarkdownPreview markdown={value} renderOptions={renderOptions} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
