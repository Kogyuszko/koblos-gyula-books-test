import type React from "react";
import localization from "../../../../../localization/en.json";
import { Button } from "../../../../atoms";
import type { ModalProps } from "../../modal";
import "./modal-footer.scss";

type ModalFooterProps = Omit<ModalProps, "isBackdropTransparent"> & {
  addNewBook: () => void;
};

const ModalFooter: React.FC<ModalFooterProps> = ({
  addNewBook,
  setAddBookModalOpen,
}) => {
  return (
    <div className="modal-footer">
      <Button
        type="button"
        variant="outlined"
        size="md"
        onClick={() => setAddBookModalOpen(false)}
      >
        {localization.button.cancel}
      </Button>
      <Button
        type="button"
        variant="primary"
        size="md"
        onClick={() => addNewBook()}
      >
        {localization.button.save}
      </Button>
    </div>
  );
};

export default ModalFooter;
