const languages = [
  { text: 'Українська - Рідна', high: true },
  { text: 'Англійська - B1', high: false },
];

function Languages() {
  return (
    <div>
      <h2 className="mb-4 border-b-2 border-blue-500 pb-2 text-xl uppercase tracking-[1.5px] text-blue-200">Мови</h2>
      <ul className="space-y-3 text-[0.95rem]">
        {languages.map((l) => (
          <li
            key={l.text}
            className={`transition-colors hover:text-blue-300 ${l.high ? 'font-bold text-white' : 'text-slate-400'}`}
          >
            {l.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Languages;
