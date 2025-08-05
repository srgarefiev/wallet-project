export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="p-4 flex justify-between">
        <div className="text-xl font-bold">Logo</div>
        <div className="space-x-4">
          <a href="#about">О нас</a>
          <a href="#services">Услуги</a>
          <a href="#contact">Контакты</a>
          <a href="/auth" className="bg-blue-500 text-white px-3 py-1 rounded">Войти</a>
        </div>
      </header>

      <section id="about" className="p-8 bg-gray-100">
        <h2 className="text-2xl font-bold mb-2">О нас</h2>
        <p>Описание компании...</p>
      </section>

      <section id="services" className="p-8">
        <h2 className="text-2xl font-bold mb-2">Услуги</h2>
        <ul className="list-disc ml-6">
          <li>Мультивалютный кошелек</li>
          <li>Поддержка BTC, ETH, USDT</li>
          <li>Ручное подтверждение заявок</li>
        </ul>
      </section>

      <section id="contact" className="p-8 bg-gray-100">
        <h2 className="text-2xl font-bold mb-2">Контакты</h2>
        <form className="space-y-4 max-w-md">
          <input className="w-full border p-2" type="text" placeholder="Имя" />
          <input className="w-full border p-2" type="email" placeholder="Email" />
          <textarea className="w-full border p-2" placeholder="Сообщение" />
          <button className="bg-blue-500 text-white px-4 py-2 rounded">Отправить</button>
        </form>
      </section>
    </main>
  )
}
