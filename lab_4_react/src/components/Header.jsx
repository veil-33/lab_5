function Header({ theme, onToggleTheme }) {
  return (
    <header>
      <div className="mb-4 flex justify-end">
        <button
          onClick={onToggleTheme}
          className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white shadow transition hover:scale-105 hover:bg-blue-600"
        >
          {theme === 'light' ? '🌙 Нічна тема' : '☀️ Денна тема'}
        </button>
      </div>
      <h1 className="mb-1 text-[2.8rem] font-bold uppercase leading-[1.1] text-slate-800 dark:text-slate-100">
        Ваврикович Владислав
      </h1>
      <p className="mb-9 text-xl font-semibold uppercase tracking-[2px] text-blue-500">
        Студент / Ticketing Support Agent
      </p>
    </header>
  );
}

export default Header;
