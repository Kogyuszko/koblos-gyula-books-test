import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import "@testing-library/jest-dom/vitest";
import { placeholderImage } from "../../../contants/contant";
import localization from "../../../localization/en.json";
import BookItem from "./book-item";

describe("BookItem", () => {
  const mockBook = {
    title: "Test Book",
    description: "Test description",
    imageUrl: "https://example.com/image.jpg",
  };

  it("renders book item with title and image", () => {
    render(<BookItem {...mockBook} />);

    const heading = screen.getByRole("heading", { name: mockBook.title });
    expect(heading).toBeInTheDocument();
    expect(screen.getByAltText(mockBook.title)).toBeInTheDocument();
  });

  it("uses placeholder image when imageUrl is not provided", () => {
    render(<BookItem title={mockBook.title} description="Desc" imageUrl="" />);
    const img = screen.getByRole("img") as HTMLImageElement;
    expect(img.src).toContain(placeholderImage);
  });

  it("handles image error by showing placeholder", () => {
    render(<BookItem {...mockBook} />);
    const img = screen.getByAltText(mockBook.title) as HTMLImageElement;
    fireEvent.error(img);
    expect(img.src).toContain(placeholderImage);
  });

  it("uses default alt text when title is not provided", () => {
    render(<BookItem title="" description="Desc" imageUrl="" />);
    expect(
      screen.getByAltText(localization.defaultAltText),
    ).toBeInTheDocument();
  });

  it("toggles description visibility on button click", () => {
    render(<BookItem {...mockBook} />);
    const button = screen.getByRole("button");

    expect(screen.queryByText(mockBook.description)).not.toBeInTheDocument();
    expect(button).toHaveTextContent(localization.show);

    fireEvent.click(button);

    expect(screen.getByText(mockBook.description)).toBeInTheDocument();
    expect(button).toHaveTextContent(localization.hide);

    fireEvent.click(button);

    expect(screen.queryByText(mockBook.description)).not.toBeInTheDocument();
  });

  it("does not render title link when title is not provided", () => {
    render(<BookItem title="" description="Desc" imageUrl="" />);
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });
});
