import type React from "react";
import type { Book } from "../../../data/data";
import { Backdrop } from "../../atoms";
import { ModalFooter } from "./components/footer";
import { ModalHeader } from "./components/header";
import "./modal.scss";

export type ModalProps = {
  setAddBookModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isBackdropTransparent?: boolean;
};

export type ModalPropsExtended = ModalProps & {
  children: React.ReactNode;
  books: Book[];
  setBooks: React.Dispatch<React.SetStateAction<Book[]>>;
};

const Modal: React.FC<ModalPropsExtended> = ({
  setAddBookModalOpen,
  isBackdropTransparent = false,
  children,
  books,
  setBooks,
}) => {
  const addNewBookHandler = () => {
    const newBook: Book = {
      id: String(books.length + 1),
      title: `New Book ${books.length + 1}`,
      description:
        "This is a newly added book. Phasellus in orci massa. Suspendisse tempus felis ut malesuada ullamcorper. Nullam luctus nulla at fringilla aliquet. Cras volutpat cursus metus id placerat. Vivamus ac sagittis risus, vel vehicula odio. Nunc orci risus, efficitur vitae ipsum in, lacinia pretium leo. Fusce eleifend pellentesque viverra. Nam convallis tempus lacus consectetur sollicitudin.",
      imageUrl: `https://picsum.photos/id/${books.length + 1}/768/432`,
    };
    setBooks([...books, newBook]);
    setAddBookModalOpen(false);
  };

  return (
    <>
      <div className={"modal-wrapper"}>
        <div className={"modal"}>
          <ModalHeader setAddBookModalOpen={setAddBookModalOpen} />
          <div className={"modal-content"}>{children}</div>
          <ModalFooter
            setAddBookModalOpen={setAddBookModalOpen}
            addNewBook={addNewBookHandler}
          />
        </div>
      </div>
      <Backdrop
        isTransparent={isBackdropTransparent}
        onClick={() => setAddBookModalOpen(false)}
      />
    </>
  );
};

export default Modal;
