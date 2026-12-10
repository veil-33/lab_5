import { useEffect, useState } from 'react';

const FORM_ENDPOINT = 'https://formspree.io/f/xaqknvvr';
const inputClass =
  'rounded border border-slate-300 bg-white p-2.5 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  // Показуємо вікно через 1 хвилину, якщо користувач ще не закривав його у цій сесії
  useEffect(() => {
    if (sessionStorage.getItem('feedbackClosed')) return;
    const timerId = setTimeout(() => setIsOpen(true), 60000);
    return () => clearTimeout(timerId);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('feedbackClosed', '1');
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 text-slate-900 shadow-2xl dark:bg-slate-800 dark:text-slate-100">
            <h3 className="mb-4 text-xl font-bold">Форма зворотного зв'язку</h3>
            <form action={FORM_ENDPOINT} method="POST" className="flex flex-col gap-3">
              <input type="text" name="name" placeholder="Ваше ім'я" required className={inputClass} />
              <input type="email" name="email" placeholder="Ваш email" required className={inputClass} />
              <input type="tel" name="phone" placeholder="Номер телефону" className={inputClass} />
              <textarea name="message" placeholder="Ваше повідомлення" rows="4" required className={inputClass} />
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 rounded bg-blue-500 px-4 py-2 font-semibold text-white transition hover:bg-blue-600"
                >
                  Надіслати
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 rounded bg-slate-200 px-4 py-2 font-semibold text-slate-800 transition hover:bg-slate-300 dark:bg-slate-600 dark:text-slate-100 dark:hover:bg-slate-500"
                >
                  Закрити
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ContactForm;
