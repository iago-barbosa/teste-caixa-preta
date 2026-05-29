export default function Sidebar({ tabs, active, onSelect }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div>
          <strong>Finance</strong>
          <span>Controle</span>
        </div>
        <small>Gestão de gastos e metas financeiras</small>
      </div>

      <nav className="nav-list">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={active === tab.id ? "nav-item active" : "nav-item"}
            onClick={() => onSelect(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="nav-dropdown">
        <label htmlFor="mobile-nav" className="sr-only">
          Selecione a seção
        </label>
        <select
          id="mobile-nav"
          value={active}
          onChange={(event) => onSelect(event.target.value)}
        >
          {tabs.map((tab) => (
            <option key={tab.id} value={tab.id}>
              {tab.label}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
}
