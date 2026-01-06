import { LuPlus } from "react-icons/lu";
import { Button, Typography } from "../../../components";
import localization from "../../../localization/en.json";

const BookListHeader = ({
  setAddBookModalOpen,
}: {
  setAddBookModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <section>
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <Typography variant={"h1"}>{localization.pageTitle}</Typography>
          <Typography variant="p">{localization.welcomeMessage}</Typography>
        </div>
        <Button
          variant="primary"
          size="lg"
          onClick={() => setAddBookModalOpen(true)}
          className="my-auto"
        >
          <LuPlus />
          {localization.button.addBook}
        </Button>
      </div>
    </section>
  );
};

export default BookListHeader;
