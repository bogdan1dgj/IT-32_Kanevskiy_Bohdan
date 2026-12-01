
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="error-box">
      <div style={{ fontSize: "45px" }}>⚠️</div>

      <h2>Виникла помилка!</h2>

      <p>Не вдалося завантажити каталог товарів.</p>

      <p>{error.message}</p>

      <button onClick={() => reset()}>
        Спробувати ще раз
      </button>
    </div>
  );
}
