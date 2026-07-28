import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { AskSagaPreview } from "@/components/ask-saga-preview";
import { ProfilesPreview } from "@/components/profiles-preview";
import { OpportunitiesPreview } from "@/components/opportunities-preview";
import { HowItWorks } from "@/components/how-it-works";
import { WaitlistForm } from "@/components/waitlist-form";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg text-ink">
      <Header />
      <Hero />
      <AskSagaPreview />
      <ProfilesPreview />
      <OpportunitiesPreview />
      <HowItWorks />
      <WaitlistForm />
      <Footer />
    </main>
  );
}
