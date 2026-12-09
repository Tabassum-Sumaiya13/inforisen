import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { GlobalGrowth } from "@/components/sections/GlobalGrowth";
import { Counter } from "@/components/sections/Counter";
import { SmmServices } from "@/components/sections/SmmServices";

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
      </main>
    </>
  );
}