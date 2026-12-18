import { useEffect } from "react";

// Every route calls this. A page that skipped it would keep the tab title and
// description of the page visited before it.
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}
