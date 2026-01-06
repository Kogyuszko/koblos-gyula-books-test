import { LuPlus } from "react-icons/lu";
import localization from "../../../localization/en.json";
import { Button, Typography } from "../../atoms";

const BookNotFound = () => {
  return (
    <section className="flex flex-column gap-6">
      <div>
        <Typography variant="h2">{localization.noBooks.title}</Typography>
        <Typography variant="p">{localization.noBooks.message}</Typography>
      </div>
      <div>
        <Button
          disabled
          variant="outlined"
          size="lg"
          onClick={() => alert("Button clicked!")}
        >
          <LuPlus />
          {localization.button.addBook}
        </Button>
      </div>
    </section>
  );
};

export default BookNotFound;
