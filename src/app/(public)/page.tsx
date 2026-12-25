import OriginalHome from "@/components/home/OriginalHome";
import AparaturSection from "@/components/home/AparaturSection";
import HealthSection from "@/components/home/HealthSection";
import RecapSection from "@/components/home/RecapSection";
import PartnerSection from "@/components/home/PartnerSection";
import { getArticles, href } from "@/lib/api/articles";
export default async function Home() {
  const articles = (await getArticles()).slice(0, 8).map((a) => ({ url: href(a), judul: a.judul }));
  return <><OriginalHome /><AparaturSection /><HealthSection /><RecapSection articles={articles} /><PartnerSection /></>;
}
