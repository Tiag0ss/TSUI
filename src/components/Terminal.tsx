import { useState, type FormEvent, type KeyboardEvent } from 'react';

export type TerminalLine = {
  id: string;
  kind: 'in' | 'out';
  text: string;
};

export function Terminal({
  welcome = 'TSUI terminal. Type help.',
  prompt = '$',
  onCommand,
}: {
  welcome?: string;
  prompt?: string;
  onCommand: (command: string) => string | Promise<string>;
}) {
  const [lines, setLines] = useState<TerminalLine[]>([{ id: 'welcome', kind: 'out', text: welcome }]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);

  const push = (kind: TerminalLine['kind'], text: string) => {
    setLines((current) => [...current, { id: `${Date.now()}-${current.length}`, kind, text }]);
  };

  const submit = async (event?: FormEvent) => {
    event?.preventDefault();
    const command = value.trim();
    if (!command) return;
    push('in', `${prompt} ${command}`);
    setHistory((current) => [...current, command]);
    setCursor(-1);
    setValue('');
    const output = await onCommand(command);
    if (output) push('out', output);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      const next = cursor < 0 ? history.length - 1 : Math.max(0, cursor - 1);
      if (history[next]) {
        setCursor(next);
        setValue(history[next]!);
      }
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (cursor < 0) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(-1);
        setValue('');
      } else {
        setCursor(next);
        setValue(history[next]!);
      }
    }
  };

  return (
    <div className="tsui-terminal">
      <div className="tsui-terminal-log">
        {lines.map((line) => (
          <pre key={line.id} className={line.kind === 'in' ? 'is-in' : undefined}>
            {line.text}
          </pre>
        ))}
      </div>
      <form className="tsui-terminal-form" onSubmit={submit}>
        <span>{prompt}</span>
        <input value={value} onChange={(event) => setValue(event.target.value)} onKeyDown={onKeyDown} aria-label="Terminal command" />
      </form>
    </div>
  );
}
