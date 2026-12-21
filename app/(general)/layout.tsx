import { Navbar } from "@/components/Navbar/Navbar";


export default function AboutLayout({
    children
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Navbar />
            <div>
                {children}
            </div>
        </>
    );
}