import { ArrowRightIcon } from "@heroicons/react/24/outline";
import AcmeLogo from "./ui/acme-logo";
import Link from "next/link";
import { lusitana } from "./ui/fonts";
import Image from "next/image";

export default function Page(){
  return ( 
    <main className="flex min-h-screen flex-col p-6">
      <div className="flex h-20 shrink-0 items-end rounded-lg bg-blue-500 p-4 md:h-52">
        <AcmeLogo/>
        <div
  className="relative w-0 h-0 border-l-[15px] border-r-[15px] border-b-[26px] border-l-transparent border-r-transparent border-b-black"
/>
        <p className={`${lusitana.className}`}>hello world <strong>this is bold text</strong></p>
      </div>

      <Image
      src="/hero-desktop.png"
      width={1000}
      height={760}
      className="hidden md:block"
      alt="Screenshot of the dashboard application" />

    <Image 
    src="/hero-mobile.png"
    width={1000}
    height={600}
    className="hidden md:block"
    alt="Screenshot of the dashboard mobile application"
    />

    </main>
  )
}