function Contacts() {
  return (
    <div className="mb-8">
      <h2 className="mb-4 border-b-2 border-blue-500 pb-2 text-xl uppercase tracking-[1.5px] text-blue-200">Контакти</h2>
      <ul className="space-y-3 text-[0.95rem]">
        <li className="transition-colors hover:text-blue-300">📍 м. Львів, Україна</li>
        <li className="transition-colors hover:text-blue-300">
          📧 <a href="mailto:vavrukvlad0109@gmail.com">vavrukvlad0109@gmail.com</a>
        </li>
      </ul>
    </div>
  );
}

export default Contacts;
