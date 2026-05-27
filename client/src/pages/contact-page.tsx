import { ContactSection } from "../components/sections/contact-section";
import { PageContainer } from "../components/layout/page-container";
import { PageIntro } from "../components/layout/page-intro";

export function ContactPage() {
  return (
    <div>
      <PageContainer className="pb-0">
        <PageIntro
          title="Contact"
          description="If you have a product, design, or collaboration opportunity in mind, this is the best place to reach me."
        />
      </PageContainer>
      <ContactSection />
    </div>
  );
}
