import Image from "next/image";
import Link from "next/link";
import TopMenuItem from "./TopMenuItem";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";

export default async function TopMenu() {
    const session = await getServerSession(authOptions);

    return (
        <nav className="flex items-center justify-between px-6 py-3 bg-white shadow-sm border-b border-gray-200">
            <div className="flex items-center gap-4">
                {session ? (
                    <Link href="/api/auth/signout" className="text-sm font-semibold text-black hover:text-gray-400 underline underline-offset-2 transition-colors">
                        Sign-Out
                    </Link>
                ) : (
                    <Link href="/signin" className="text-sm font-semibold text-black hover:text-gray-400 underline underline-offset-2 transition-colors">
                        Sign-In
                    </Link>
                )}
                <Link href="/mybooking" className="text-sm font-semibold text-black hover:text-gray-400 underline underline-offset-2 transition-colors">
                    My Booking
                </Link>
            </div>
            <div className="flex items-center gap-3">
                <TopMenuItem title="Booking" pageRef="/booking" />
                <Image src="/img/logo.png" alt="VenueVista Logo" width={36} height={36} className="rounded-md" />
            </div>
        </nav>
    );
}
