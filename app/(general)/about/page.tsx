import type { Metadata } from "next";

export const metadata: Metadata = {
    title: 'About',
    description: 'About us page',
};

export default function AboutPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-black p-4">
            <h1 className="text-3xl font-bold mb-4">About Us</h1>
            <p className="text-gray-600 dark:text-gray-300 max-w-md text-center">
                Welcome to our minimalistic about page.
            </p>
        </div>
    )
}