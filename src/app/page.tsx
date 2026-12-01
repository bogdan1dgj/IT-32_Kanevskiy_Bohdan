
import Link from "next/link";

export default function Home() {
  return (
    <section className="hero">
      <p className="subtitle">Ласкаво просимо до TechStore</p>

      <h1>Технології для твого життя</h1>

      <p className="hero-description">
        Відкрий світ сучасної техніки. У нас ти знайдеш
        смартфони, ноутбуки та інші пристрої.
      </p>

      <Link href="/catalog" className="button">
        Перейти до каталогу
      </Link>
    </section>
  );
}
