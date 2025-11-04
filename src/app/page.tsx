import Image from "next/image";
import { CreateParty } from "../components/create-party";
import { env } from "~/env";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "~/components/ui/ui/alert";
import { Megaphone } from "lucide-react";
import { Button } from "~/components/ui/ui/button";

export default async function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <div className="container flex flex-col items-center justify-center gap-12 px-4 py-16 ">
        <Image
          src={env.NEXT_PUBLIC_MY_LOGO}
          width={666}
          height={375}
          alt="Karaoke Party logo"
          priority={true}
        />

        <CreateParty />

        <div>
          <Link href="/terms-of-service" className="hover:underline">
            Terms of Service
          </Link>
        </div>
      </div>
    </main>
  );
}
