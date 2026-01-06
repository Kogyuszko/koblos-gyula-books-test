import React from "react";
import { LuChevronDown, LuChevronUp } from "react-icons/lu";
import { placeholderImage } from "../../../contants/contant";
import type { Book } from "../../../data/data";
import localization from "../../../localization/en.json";
import { Button, Typography } from "../../atoms";
import "./book-item.scss";

const BookItem = (props: Omit<Book, "id">) => {
  const { title, description, imageUrl } = props;
  const attributeText = title || localization.defaultAltText;
  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement, Event>,
  ) => {
    e.currentTarget.src = placeholderImage;
  };

  const [showDescription, setShowDescription] = React.useState(true);

  return (
    <div className="book-item" title={attributeText}>
      <a
        href={"/"}
        className="book-item-image-wrapper"
        image-loading-text={localization.loading}
        aria-label={attributeText}
      >
        <img
          src={imageUrl || placeholderImage}
          alt={attributeText}
          fetchPriority="high"
          onError={handleImageError}
        />
      </a>
      <div className="book-item-content">
        {title && (
          <a href={"/"}>
            <Typography variant="h2">{title}</Typography>
          </a>
        )}
        {description && !showDescription && (
          <Typography variant="p" lineClamp={3}>
            {description}
          </Typography>
        )}
        <div className={"flex justify-end"}>
          <Button
            variant="outlined"
            size="sm"
            onClick={() => setShowDescription((s) => !s)}
          >
            {showDescription ? localization.show : localization.hide}
            {showDescription ? <LuChevronDown /> : <LuChevronUp />}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BookItem;
