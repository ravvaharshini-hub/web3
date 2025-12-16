import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Lokachakra - Dashboard",
    description: "Lokachakra - Modern Dashboard Application",
    keywords: ["dashboard", "analytics", "lokachakra"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                <div className="bg-gradient-mesh" />
                {children}
            </body>
        </html>
    );
}
