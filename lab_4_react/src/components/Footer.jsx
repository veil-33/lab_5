import { useEffect, useState } from 'react';

function readStorage() {
  const data = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    data[key] = localStorage.getItem(key);
  }
  return data;
}

function Footer() {
  const [info, setInfo] = useState({});

  useEffect(() => {
    // Зберігаємо інформацію про ОС та браузер у localStorage
    localStorage.setItem('userAgent', navigator.userAgent);
    localStorage.setItem('platform', navigator.platform);
    localStorage.setItem('language', navigator.language);
    localStorage.setItem('screen', `${window.screen.width}x${window.screen.height}`);
    // Зчитуємо все з localStorage для відображення
    setInfo(readStorage());
  }, []);

  return (
    <footer className="border-t border-slate-200 pt-4 text-xs text-slate-400 dark:border-slate-700">
      <p className="mb-2">&copy; 2026 Ваврикович Владислав. Створено в рамках Лабораторної роботи №4.</p>
      <ul className="space-y-1 break-words">
        {Object.entries(info).map(([key, value]) => (
          <li key={key}>
            <strong>{key}:</strong> {value}
          </li>
        ))}
      </ul>
    </footer>
  );
}

export default Footer;
