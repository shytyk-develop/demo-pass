import { BuyBar } from "@/components/BuyBar";
import { Closing } from "@/components/Closing";
import { Configurator } from "@/components/Configurator";
import { Faq } from "@/components/Faq";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { Specs } from "@/components/Specs";
import { Story } from "@/components/Story";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Highlights />
        <Features />
        <Story />
        <Configurator />
        <Specs />
        <Faq />
        <Closing />
      </main>
      <Footer />
      <BuyBar />
    </>
  );
}
