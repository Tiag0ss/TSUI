import { useEffect, useMemo, useState } from 'react';
import { Breadcrumbs, Button, Card, Icon, IconButton, Typography } from '@tiag0ss/tsui';
import { CATALOG, CATALOG_BY_ID, pagesInGroup, type DocEntry } from './catalog';
import { DocExample } from './examples';
import { highlightDocsCode } from './highlightDocsCode';
import { openTemplate, TEMPLATES } from './templates';

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.left = '-9999px';
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand('copy');
    field.remove();
    return ok;
  }
}

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const html = useMemo(() => highlightDocsCode(code), [code]);

  useEffect(() => {
    setCopied(false);
  }, [code]);

  const copy = async () => {
    const ok = await copyText(code);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="pg-code-block">
      <IconButton
        className="pg-code-copy"
        label={copied ? 'Copied' : 'Copy code'}
        icon={<Icon name={copied ? 'check' : 'copy'} />}
        onClick={() => void copy()}
      />
      <pre className="pg-code">
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  );
}

function importSnippet(entry: DocEntry) {
  if (!entry.importNames?.length) return null;
  const path = entry.importPath ?? '@tiag0ss/tsui';
  return `import { ${entry.importNames.join(', ')} } from '${path}';`;
}

export function DocPage({ id, navigate }: { id: string; navigate: (id: string) => void }) {
  const entry = CATALOG_BY_ID[id] ?? CATALOG_BY_ID.overview;
  const pages = pagesInGroup(entry.group);
  const index = pages.findIndex((item) => item.id === entry.id);
  const previous = index > 0 ? pages[index - 1] : null;
  const next = index >= 0 && index < pages.length - 1 ? pages[index + 1] : null;
  const snippet = importSnippet(entry);

  if (entry.id === 'overview') {
    return (
      <article className="pg-doc pg-doc-overview">
        <DocExample id="overview" navigate={navigate} />
      </article>
    );
  }

  if (entry.id === 'templates') {
    return (
      <article className="pg-doc">
        <Breadcrumbs
          items={[
            { id: 'overview', label: 'Docs', onClick: () => navigate('overview') },
            { id: 'templates', label: 'Templates' },
          ]}
        />
        <Typography variant="overline">Templates</Typography>
        <Typography variant="h2">Templates</Typography>
        <p className="pg-lead">{entry.summary}</p>
        <div className="pg-grid pg-grid-2">
          {TEMPLATES.map((item) => (
            <button key={item.id} type="button" className="pg-type-card" onClick={() => openTemplate(item.href)}>
              <strong>{item.title}</strong>
              <span className="pg-muted">{item.summary}</span>
              <span className="pg-type-count">Open in a new window</span>
            </button>
          ))}
        </div>
      </article>
    );
  }

  return (
    <article className="pg-doc">
      <Breadcrumbs
        items={[
          { id: 'overview', label: 'Docs', onClick: () => navigate('overview') },
          { id: 'group', label: entry.group, onClick: () => navigate(CATALOG.find((item) => item.group === entry.group && item.index)?.id ?? entry.id) },
          { id: entry.id, label: entry.title },
        ]}
      />
      <Typography variant="overline">{entry.group}</Typography>
      <Typography variant="h2">{entry.title}</Typography>
      <p className="pg-lead">{entry.summary}</p>

      {snippet ? (
        <section className="pg-doc-section">
          <Typography variant="h4">Import</Typography>
          <CodeBlock code={snippet} />
        </section>
      ) : null}

      {entry.usage ? (
        <section className="pg-doc-section">
          <Typography variant="h4">Usage</Typography>
          <CodeBlock code={entry.usage} />
        </section>
      ) : null}

      <section className="pg-doc-section">
        <Typography variant="h4">{entry.index || entry.id === 'overview' ? 'Browse' : 'Example'}</Typography>
        <DocExample id={entry.id} navigate={navigate} />
      </section>

      {entry.props?.length ? (
        <section className="pg-doc-section">
          <Typography variant="h4">Props</Typography>
          <Card className="pg-props">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Default</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {entry.props.map((prop) => (
                  <tr key={prop.name}>
                    <td>
                      <code>{prop.name}</code>
                    </td>
                    <td>
                      <code>{prop.type}</code>
                    </td>
                    <td>{prop.defaultValue ?? '—'}</td>
                    <td>{prop.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </section>
      ) : null}

      {entry.notes?.length ? (
        <section className="pg-doc-section">
          <Typography variant="h4">Notes</Typography>
          <ul className="pg-notes">
            {entry.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {!entry.index && entry.id !== 'overview' ? (
        <nav className="pg-doc-pager">
          {previous ? (
            <Button variant="ghost" onClick={() => navigate(previous.id)}>
              ← {previous.title}
            </Button>
          ) : (
            <span />
          )}
          {next ? (
            <Button variant="ghost" onClick={() => navigate(next.id)}>
              {next.title} →
            </Button>
          ) : null}
        </nav>
      ) : null}
    </article>
  );
}
