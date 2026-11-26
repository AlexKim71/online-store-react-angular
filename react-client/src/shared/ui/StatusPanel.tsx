import type { ReactNode } from 'react';

type StatusPanelProps = {
  kind: 'loading' | 'error' | 'empty' | 'info';
  children: ReactNode;
  action?: ReactNode;
};

export function StatusPanel({ kind, children, action }: StatusPanelProps) {
  return (
    <section
      className={`status-panel status-panel--${kind}`}
      role={kind === 'error' ? 'alert' : 'status'}
      aria-live={kind === 'error' ? 'assertive' : 'polite'}
    >
      <p>{children}</p>
      {action}
    </section>
  );
}
