import { useRef, useState, type DragEvent } from 'react';
import { Button } from './Button';
import { Icon } from './Icon';
import { IconButton } from './IconButton';
import { LinearProgress } from './Progress';

export type UploadedFile = {
  id: string;
  name: string;
  size?: number;
  progress?: number;
  status?: 'queued' | 'uploading' | 'done' | 'error';
  error?: string;
};

function formatSize(size?: number) {
  if (size == null) return '';
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

export function FileUploader({
  accept,
  multiple = false,
  disabled = false,
  label = 'Choose files',
  dropLabel = 'Drop files here',
  onFiles,
}: {
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  label?: string;
  dropLabel?: string;
  onFiles: (files: File[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const emit = (list: FileList | null) => {
    if (!list?.length) return;
    onFiles(Array.from(list));
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    emit(event.dataTransfer.files);
  };

  return (
    <div
      className={`tsui-uploader${dragging ? ' is-dragging' : ''}${disabled ? ' is-disabled' : ''}`}
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
    >
      <Icon name="upload" size={20} />
      <p>{dropLabel}</p>
      <Button variant="secondary" disabled={disabled} onClick={() => inputRef.current?.click()}>
        {label}
      </Button>
      <input
        ref={inputRef}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(event) => {
          emit(event.target.files);
          event.target.value = '';
        }}
      />
    </div>
  );
}

export function UploadCollection({
  items,
  onRemove,
  emptyLabel = 'No files',
}: {
  items: UploadedFile[];
  onRemove?: (id: string) => void;
  emptyLabel?: string;
}) {
  if (items.length === 0) return <p className="tsui-upload-empty">{emptyLabel}</p>;
  return (
    <ul className="tsui-upload-collection">
      {items.map((item) => (
        <li key={item.id} className={`tsui-upload-item is-${item.status ?? 'done'}`}>
          <Icon name="file" />
          <div className="tsui-upload-meta">
            <strong>{item.name}</strong>
            <span>
              {formatSize(item.size)}
              {item.status === 'error' && item.error ? ` · ${item.error}` : ''}
            </span>
            {item.status === 'uploading' ? <LinearProgress value={item.progress ?? 0} /> : null}
          </div>
          {onRemove ? (
            <IconButton label={`Remove ${item.name}`} icon={<Icon name="close" />} onClick={() => onRemove(item.id)} />
          ) : null}
        </li>
      ))}
    </ul>
  );
}
