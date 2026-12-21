type HeaderProps = {
  onClearAll: () => void;
};

export function Header({ onClearAll }: HeaderProps) {
  return (
    <header className="header">
      <h1>Tidy Todos</h1>
      <button type="button" className="icon-button" onClick={onClearAll}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
        </svg>
      </button>
    </header>
  );
}
