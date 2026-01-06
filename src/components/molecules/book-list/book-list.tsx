import type { Book } from "../../../data/data";
import { BookItem } from "../book-item";
import { BookNotFound } from "../book-notfound";
import "./book-list.scss";

const BookList = ({ books = [] }: { books: Book[] }) => {
  if (books?.length === 0) return <BookNotFound />;
  return (
    <section className="book-list">
      {books.map((book: Book) => (
        <BookItem key={book.id} {...book} />
      ))}
    </section>
  );
};

export default BookList;
