import { useEffect, useState } from 'react';

// Номер варіанта (порядковий номер у журналі групи)
const VARIANT_NUMBER = 8;

function Reviews() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT_NUMBER}/comments`)
      .then((response) => {
        if (!response.ok) throw new Error(`Помилка сервера: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (!cancelled) setComments(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="mb-8">
      <h2 className="relative mb-4 border-b-2 border-slate-200 pb-2 text-2xl uppercase text-slate-800 after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-12 after:bg-blue-500 dark:border-slate-700 dark:text-slate-100">Відгуки попередніх роботодавців</h2>
      {loading && <p className="text-slate-500">Завантаження...</p>}
      {error && <p className="text-red-500">{error}</p>}
      <div className="space-y-3">
        {comments.map((c) => (
          <article
            key={c.id}
            className="rounded-lg border-l-4 border-blue-500 bg-slate-50 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:bg-slate-800"
          >
            <h3 className="font-semibold capitalize text-slate-900 dark:text-slate-100">{c.name}</h3>
            <p className="mb-2 text-xs text-blue-500">{c.email}</p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{c.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
