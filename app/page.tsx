import Course from "@/components/course";
import Header from "@/components/header";
import Skills from "@/components/skills";
import { Meteors } from "@/components/ui/meteors";

export default function Home() {
  return (

    <div className="bg-[#0D0F12]  max-md:pt-[100px]  pt-[200px] flex-col text-white flex  items-center justify-center px-6 md:px-16 gap-12 relative overflow-hidden">
      <Meteors className="z-0" />
      <Header />

      <Skills />
      <Course />
    </div>
  );
}
