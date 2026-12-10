import { useEffect, useState } from 'react';
import Contacts from './components/Contacts';
import Skills from './components/Skills';
import Languages from './components/Languages';
import Header from './components/Header';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

// Денна тема: 07:00-21:00, нічна: увесь інший час
function getAutoTheme() {
  const hours = new Date().getHours();
  return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

function App() {
  const [theme, setTheme] = useState('light');

  // Автоматичний вибір теми за часом доби при завантаженні
  useEffect(() => {
    setTheme(getAutoTheme());
  }, []);

  // Застосування теми: клас dark на кореневому елементі
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  return (
    <div className="flex min-h-screen justify-center bg-slate-100 px-5 py-10 font-sans text-slate-700 transition-colors dark:bg-slate-950 dark:text-slate-300">
      <div className="flex w-full max-w-[950px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl transition-colors dark:bg-slate-900 md:flex-row">
        <aside className="bg-slate-800 px-8 py-10 text-slate-50 dark:bg-slate-950 md:w-[35%]">
          <Contacts />
          <Skills />
          <Languages />
        </aside>
        <main className="px-6 py-10 md:w-[65%] md:px-11 md:py-12">
          <Header theme={theme} onToggleTheme={toggleTheme} />
          <About />
          <Education />
          <Experience />
          <Projects />
          <Reviews />
          <Footer />
        </main>
      </div>
      <ContactForm />
    </div>
  );
}

export default App;
