import { useScrollToHash } from "@/hooks/use-scroll-to-hash";
import { Navigation, SkipLink } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Team } from "@/components/Team";
import { Footer } from "@/components/Footer";
import { HowJamWorks } from "@/components/site/HowJamWorks";
import { Speed } from "@/components/site/Speed";
import { Doom } from "@/components/site/Doom";
import { Sdk } from "@/components/site/Sdk";
import { GrayPaperCode } from "@/components/site/GrayPaperCode";
import { Architecture } from "@/components/site/Architecture";
import { Ecosystem } from "@/components/site/Ecosystem";
import { Roadmap } from "@/components/site/Roadmap";
import { Community } from "@/components/site/Community";

const Index = () => {
  useScrollToHash();
  return (
    <div className="min-h-screen bg-background">
      <SkipLink />
      <Navigation />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <HowJamWorks />
        <Speed />
        <Doom />
        <Sdk />
        <GrayPaperCode />
        <Architecture />
        <Ecosystem />
        <Roadmap />
        <Team />
        <Community />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
