import { useEffect } from "react";

const useDocumentTitle = (title?: string) => {
  useEffect(() => {
    if (!title) return;

    const previousTitle = document.title;
    document.title = title;

    return () => {
      document.title = previousTitle;
    };
  }, [title]);
};

export default useDocumentTitle;