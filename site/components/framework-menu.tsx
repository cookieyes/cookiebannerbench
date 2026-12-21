/**
 * The framework switch: a dropdown whose options are links. Each framework is
 * its own page, so choosing one is navigation, and the options are plain
 * anchors a crawler follows and a reader without JavaScript can use.
 * enhance.js only closes it on an outside click or Escape.
 */
export interface FrameworkMenuOption {
  label: string;
  href: string;
  current: boolean;
}

export function FrameworkMenu({
  options,
  label = "Framework",
}: {
  options: FrameworkMenuOption[];
  label?: string;
}) {
  if (options.length < 2) return null;
  const current = options.find((o) => o.current) ?? options[0];
  return (
    <div className="fw-menu-wrap">
      <span className="t-label secondary" aria-hidden="true">
        {label}
      </span>
      <details className="fw-menu">
        <summary aria-label={`${label}: ${current?.label ?? ""}. Change ${label.toLowerCase()}`}>
          {current?.label}
        </summary>
        <nav className="menu" aria-label={label}>
          {options.map((o) => (
            <a key={o.href} href={o.href} aria-current={o.current ? "page" : undefined}>
              {o.label}
            </a>
          ))}
        </nav>
      </details>
    </div>
  );
}
