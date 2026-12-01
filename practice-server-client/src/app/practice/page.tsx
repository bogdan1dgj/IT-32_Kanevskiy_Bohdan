
import InteractiveList from "./InteractiveList";

export default function PracticePage() {
  const books = [
    {
      id: 1,
      title: "Гаррі Поттер",
      author: "Джоан Роулінг",
      genre: "Фентезі",
    },
    {
      id: 2,
      title: "Дюна",
      author: "Френк Герберт",
      genre: "Фантастика",
    },
    {
      id: 3,
      title: "Володар перснів",
      author: "Джон Толкін",
      genre: "Фентезі",
    },
    {
      id: 4,
      title: "Марсіанин",
      author: "Енді Вейр",
      genre: "Фантастика",
    },
    {
      id: 5,
      title: "Шерлок Холмс",
      author: "Артур Конан Дойл",
      genre: "Детектив",
    },
    {
      id: 6,
      title: "451 градус за Фаренгейтом",
      author: "Рей Бредбері",
      genre: "Фантастика",
    },
  ];

  return (
    <main>
      <h1>Електронна бібліотека</h1>

      <p>Загальна кількість книг: {books.length}</p>

      <InteractiveList books={books} />
    </main>
  );
}
