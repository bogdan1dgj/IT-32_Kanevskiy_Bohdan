
export default function ContactsPage() {
  return (
    <section>
      <h1>Контакти</h1>

      <p>
        Зв'яжіться з нами, якщо у вас виникли запитання.
      </p>

      <div className="product-grid">
        <div className="product-card">
          <div className="product-icon">📍</div>
          <h3>Адреса</h3>
          <p>м. Луцьк, Україна</p>
        </div>

        <div className="product-card">
          <div className="product-icon">📞</div>
          <h3>Телефон</h3>
          <p>+380 50 123 45 67</p>
        </div>

        <div className="product-card">
          <div className="product-icon">✉️</div>
          <h3>Email</h3>
          <p>techstore@example.com</p>
        </div>
      </div>
    </section>
  );
}
