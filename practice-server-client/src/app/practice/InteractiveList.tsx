
"use client";

import { useState } from "react";

type Book = {
  id: number;
  title: string;
  author: string;
  genre: string;
};

export default function InteractiveList({ books }: { books: Book[] }) {
  const [query, setQuery] = useState("");
  const [onlyFantasy, setOnlyFantasy] = useState(false);

  const filteredBooks = books.filter((book) => {
    const matchesSearch = book.title
      .toLowerCase()
      .includes(query.toLowerCase());

    const matchesGenre = onlyFantasy
      ? book.genre === "Фантастика"
      : true;

    return matchesSearch && matchesGenre;
  });

  return (
    <div>
      <h2>Список книг</h2>

      <input
        type="text"
        placeholder="Введіть назву книги..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <br />
      <br />

      <label>
        <input
          type="checkbox"
          checked={onlyFantasy}
          onChange={(e) => setOnlyFantasy(e.target.checked)}
        />
        Лише фантастика
      </label>

      <div>
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <div key={book.id}>
              <h3>{book.title}</h3>
              <p>Автор: {book.author}</p>
              <p>Жанр: {book.genre}</p>
              <hr />
            </div>
          ))
        ) : (
          <p>Нічого не знайдено</p>
        )}
      </div>
    </div>
  );
}
