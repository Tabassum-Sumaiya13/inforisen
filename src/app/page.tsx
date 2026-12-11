import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { GlobalGrowth } from "@/components/sections/GlobalGrowth";
import { Counter } from "@/components/sections/Counter";
import { SmmServices } from "@/components/sections/SmmServices";
import { HowToUse } from "@/components/sections/HowToUse";
import { PaymentMethods } from "@/components/sections/PaymentMethods";
import { Advantages } from "@/components/sections/Advantages";
import { keyFeatures } from "@/data/advantages";
import { SmmProvider } from "@/components/sections/SmmProvider";
import { KeyPower } from "@/components/sections/KeyPower";
import { SocialMedia } from "@/components/sections/SocialMedia";
import { Affiliate } from "@/components/sections/Affiliate";
import { AffiliateWhyFlow } from "@/components/sections/AffiliateWhyFlow";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { ClientFeedback } from "@/components/sections/ClientFeedback";
import { BestProvider } from "@/components/sections/BestProvider";
import { Faq } from "@/components/sections/Faq";
import { Blogs } from "@/components/sections/Blogs";
import { PaymentGateways } from "@/components/sections/PaymentGateways";
import { Footer } from "@/components/layout/Footer";
export default function Home ()
{
  return (
    <>
      <Header />
      <main className="flex flex-col gap-section">
        {/* touching sections in Figma = no gap */ }
        <div>
          <Hero />
          <GlobalGrowth />
          <Counter />
          
        </div>
        <SmmServices />
        <HowToUse />
        <PaymentMethods />
        <div>
          <Advantages id="advantages" content={ keyFeatures } />
          <SmmProvider />
          <KeyPower />
          <SocialMedia />
          <AffiliateWhyFlow>
            <Affiliate />
            <WhyChoose />
          </AffiliateWhyFlow>
          <Advantages id="key-features" content={ keyFeatures } />
        </div>
        <ClientFeedback />
        <div>
          <BestProvider />
          <Faq />
        </div>
        <Blogs />
        <PaymentGateways />

      </main>
      <Footer />
    </>
  );
}