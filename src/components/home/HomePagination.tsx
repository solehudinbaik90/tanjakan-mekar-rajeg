"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Pagination from "./Pagination";
import ArticleModal from "./ArticleModal";
import CategoryPopup from "./CategoryPopup";

// mengganti pagination statis bawaan template (14 halaman) dengan versi 4 halaman
export default function HomePagination({ current = 1 }: { current?: number }) {
  const [host, setHost] = useState<HTMLElement | null>(null);
  useEffect(() => {
    const old = document.querySelector('ul[aria-label="Navigasi halaman"]')?.parentElement;
    if (!old) return;
    const el = document.createElement("div");
    old.after(el);
    old.style.display = "none";
    setHost(el);
    return () => { el.remove(); old.style.display = ""; };
  }, []);
  return <><ArticleModal /><CategoryPopup />{host && createPortal(<Pagination current={current} />, host)}</>;
}
