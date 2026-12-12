import { notFound } from "next/navigation";

/** Sends every unknown path to `../not-found.tsx` with a real 404 status. */
export default function CatchAll() {
  notFound();
}
