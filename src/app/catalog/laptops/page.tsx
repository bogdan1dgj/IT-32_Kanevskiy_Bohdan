
const laptops = [
  {
    id: 1,
    name: "MacBook Air M4",
    description: "Ноутбук для роботи та навчання",
    price: "49 999 грн",
  },
  {
    id: 2,
    name: "ASUS VivoBook 15",
    description: "Універсальний ноутбук ASUS",
    price: "27 999 грн",
  },
  {
    id: 3,
    name: "HP Victus 15",
    description: "Ноутбук для ігор та роботи",
    price: "32 999 грн",
  },
];

export default function LaptopsPage() {
  return (
    <div>
      <h2>Ноутбуки</h2>

      <p>Каталог сучасних ноутбуків.</p>

      <div className="product-grid">
        {laptops.map((laptop) => (
          <div className="product-card" key={laptop.id}>
            <div className="product-icon">💻</div>

            <h3>{laptop.name}</h3>

            <p>{laptop.description}</p>

            <p className="price">{laptop.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
