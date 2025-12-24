import { PageContainer } from "@/components/layouts/PageContainer";
import { BannerHomePage } from "@/features/HomePage/Components/Banner";

export default function Home() {
  return (
    <PageContainer title="Home">
      <BannerHomePage />
    </PageContainer>
  );
}
