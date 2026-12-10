function Projects() {
  return (
    <section className="mb-8">
      <h2 className="relative mb-4 border-b-2 border-slate-200 pb-2 text-2xl uppercase text-slate-800 after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-12 after:bg-blue-500 dark:border-slate-700 dark:text-slate-100">Проєкти</h2>
      <ul className="list-none space-y-2 leading-relaxed text-slate-600 dark:text-slate-400">
        <li>
          <strong>БД для агентства нерухомості:</strong> Розробка системи
          управління даними за допомогою PHP та MySQL.
        </li>
        <li>
          <strong>AWS Academy:</strong> Практичний досвід роботи з екосистемою
          хмарних технологій AWS.
        </li>
      </ul>
    </section>
  );
}

export default Projects;
