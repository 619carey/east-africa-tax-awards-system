import { useParams } from "react-router-dom";
import { AwardCategoryPage as AwardCategoryComponent } from "../../components/award-category-page";
import { Header } from "../../components/header";

export function AwardCategoryPage() {
  const { category } = useParams<{ category: string }>();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <AwardCategoryComponent categorySlug={category || ""} />
      </main>
    </div>
  );
}
