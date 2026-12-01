
const smartphones = [
  {
    id: 1,
    name: "iPhone 16 Pro",
    description: "Потужний смартфон Apple з камерою Pro",
    price: "49 999 грн",
  },
  {
    id: 2,
    name: "Samsung Galaxy S25",
    description: "Флагманський смартфон Samsung",
    price: "32 999 грн",
  },
  {
    id: 3,
    name: "Xiaomi 15",
    description: "Сучасний смартфон Xiaomi",
    price: "29 999 грн",
  },
];

export default function SmartphonesPage() {
  return (
    <div>
      <h2>Смартфони</h2>

      <p>Обирайте смартфон відповідно до своїх потреб.</p>

      <div className="product-grid">
        {smartphones.map((phone) => (
          <div className="product-card" key={phone.id}>
            <div className="product-icon">📱</div>

            <h3>{phone.name}</h3>

            <p>{phone.description}</p>

            <p className="price">{phone.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
