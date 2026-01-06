import clsx from "clsx";
import type React from "react";
import localization from "../../../localization/en.json";
import "./backdrop.scss";

export type BackdropProps = {
  onClick?: () => void;
  isTransparent?: boolean;
};

const Backdrop: React.FC<BackdropProps> = ({
  onClick,
  isTransparent = false,
}) => {
  const className = clsx("backdrop", { transparent: isTransparent });
  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      aria-label={localization.ariaLabels.closeBackdrop}
    />
  );
};

export default Backdrop;
