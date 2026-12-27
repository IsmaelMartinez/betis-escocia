import { notFound } from "next/navigation";

/** Unknown addresses under /en get the 404 page in English. */
export default function UnknownEnglishPage() {
  notFound();
}
