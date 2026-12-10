const skills = [
  { text: 'Python, PHP, MySQL', high: true },
  { text: 'AWS Cloud', high: true },
  { text: 'Бенчмаркінг ПЗ', high: false },
];

function Skills() {
  return (
    <div className="mb-8">
      <h2 className="mb-4 border-b-2 border-blue-500 pb-2 text-xl uppercase tracking-[1.5px] text-blue-200">Навички</h2>
      <ul className="space-y-3 text-[0.95rem]">
        {skills.map((s) => (
          <li
            key={s.text}
            className={`transition-colors hover:text-blue-300 ${s.high ? 'font-bold text-white' : 'text-slate-400'}`}
          >
            {s.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Skills;
