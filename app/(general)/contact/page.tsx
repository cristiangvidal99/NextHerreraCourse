import type { Metadata } from "next";

export const metadata: Metadata = {
    title: 'ContactPage Title',
    description: 'ContactPage description',
};

export default function ContactPage() {
    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black"><span>Contact Page</span></div>
    )
}