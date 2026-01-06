import React from "react";
import { BookList, BookListHeader, Modal } from "./components";
import { type Book, initialBooks } from "./data/data";

const App: React.FC = () => {
  const [books, setBooks] = React.useState<Book[]>(initialBooks);
  const [addBookModalOpen, setAddBookModalOpen] = React.useState(false);

  return (
    <main className="flex flex-column gap-10 lg:gap-20">
      <BookListHeader setAddBookModalOpen={setAddBookModalOpen} />
      <BookList books={books} />
      {addBookModalOpen && (
        <Modal
          books={books}
          setBooks={setBooks}
          isBackdropTransparent={false}
          setAddBookModalOpen={setAddBookModalOpen}
        >
          {
            "I did not add form elements here to keep it simple. just click Save to add a new book with default values."
          }
        </Modal>
      )}
    </main>
  );
};

export default App;
