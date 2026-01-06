import { getBaseUrl } from "../helpers/getBaseUrl";

export type Book = {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string | null;
};

export const initialBooks = [
  {
    id: "book-1",
    title: "The Great Gatsby",
    description:
      "A novel written by American author F. Scott Fitzgerald. Donec non augue malesuada, imperdiet augue eu, pulvinar leo",
    imageUrl: `${getBaseUrl()}/images/book-1.webp`,
  },
  {
    id: "book-2",
    title: "To Kill a Mockingbird",
    description: "A novel by Harper Lee published in 1960.",
    imageUrl: `${getBaseUrl()}/images/book-2.webp`,
  },
  {
    id: "book-3",
    title: "1984",
    description:
      "A dystopian social science fiction novel by George Orwell. In tempus nisl quam, nec dictum orci posuere quis. Suspendisse rutrum tellus fermentum diam consectetur bibendum..",
    imageUrl: null,
  },
  {
    id: "book-4",
    title: "Pride and Prejudice",
    description:
      "A romantic novel of manners written by Jane Austen. Donec non augue malesuada, imperdiet augue eu, pulvinar leo.",
    imageUrl: `${getBaseUrl()}/images/book-4.webp`,
  },
  {
    id: "book-5",
    title: "The Catcher in the Rye",
    description:
      "A novel by J. D. Salinger, partially published in serial form in 1945–1946.In tempus nisl quam, nec dictum orci posuere quis. Suspendisse rutrum tellus fermentum diam consectetur bibendum. Donec non augue malesuada, imperdiet augue eu, pulvinar leo.",
    imageUrl: `${getBaseUrl()}/images/book-5.webp`,
  },
  {
    id: "book-6",
    title: "A book with missing title.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam urna lacus, accumsan a lacinia id, laoreet et est. Etiam et arcu eget magna volutpat tempor a ut elit. In tempus nisl quam, nec dictum orci posuere quis. Suspendisse rutrum tellus fermentum diam consectetur bibendum. Donec non augue malesuada, imperdiet augue eu, pulvinar leo.",
    imageUrl: `${getBaseUrl()}/images/book-6.webp`,
  },
] satisfies Book[];
