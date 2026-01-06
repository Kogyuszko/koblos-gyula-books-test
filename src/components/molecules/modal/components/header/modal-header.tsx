import type React from "react";
import { LuX } from "react-icons/lu";
import localization from "../../../../../localization/en.json";
import { Button, Typography } from "../../../../atoms";
import type { ModalProps } from "../../modal";
import "./modal-header.scss";

const ModalHeader: React.FC<Omit<ModalProps, "isBackdropTransparent">> = ({
  setAddBookModalOpen,
}) => {
  return (
    <div className={"modal-header"}>
      <Typography variant={"h2"}>{localization.modal.header.title}</Typography>
      <Button
        type="button"
        onClick={() => setAddBookModalOpen(false)}
        variant={"outlined"}
        size={"md"}
        className="btn-close"
      >
        <LuX />
      </Button>
    </div>
  );
};

export default ModalHeader;
