import OriginalHome from "@/components/home/OriginalHome";
import HomePagination from "@/components/home/HomePagination";
import MarketSection from "@/components/home/MarketSection";
import DevelopmentSection from "@/components/home/DevelopmentSection";
import AparaturSection from "@/components/home/AparaturSection";
import HealthSection from "@/components/home/HealthSection";
import RecapSection from "@/components/home/RecapSection";
import PartnerSection from "@/components/home/PartnerSection";
import { getArticles, href } from "@/lib/api/articles";
export default async function Home() {
  const articles = (await getArticles()).slice(0, 8).map((a) => ({ url: href(a), judul: a.judul }));
  return <><OriginalHome /><HomePagination /><MarketSection /><DevelopmentSection /><AparaturSection /><HealthSection /><RecapSection articles={articles} /><PartnerSection /></>;
}
