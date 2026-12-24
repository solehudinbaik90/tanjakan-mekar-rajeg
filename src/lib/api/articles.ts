import data from "@/lib/data/articles.json";
import type { Article } from "@/types/article";
export const getArticles = async (): Promise<Article[]> => data as Article[];
export const href = (a: Article) => `/artikel/${a.tahun}/${a.bulan}/${a.tanggal}/${a.slug}`;
