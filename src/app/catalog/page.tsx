
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "iPhone 16",
    description: "Сучасний смартфон Apple",
    price: "35 999 грн",
    icon: "📱",
  },
  {
    id: 2,
    name: "Samsung Galaxy S25",
    description: "Потужний смартфон Samsung",
    price: "32 999 грн",
    icon: "📱",
  },
  {
    id: 3,
    name: "MacBook Air M4",
    description: "Легкий ноутбук Apple",
    price: "49 999 грн",
    icon: "💻",
  },
  {
    id: 4,
    name: "ASUS VivoBook",
    description: "Ноутбук для роботи та навчання",
    price: "27 999 грн",
    icon: "💻",
  },
];

export default function CatalogPage() {
  return (
    <div>
      <h2>Наші товари</h2>

      <p>Оберіть техніку з нашого каталогу.</p>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-icon">{product.icon}</div>

            <h3>{product.name}</h3>

            <p>{product.description}</p>

            <p className="price">{product.price}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "35px" }}>
        <h2>Перевірка обробки помилок</h2>

        <p>
          Натисніть кнопку, щоб перевірити роботу error.tsx.
        </p>

        <Link href="/catalog?error=1" className="button">
          Викликати тестову помилку
        </Link>
      </div>
    </div>
  );
}
