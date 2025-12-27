import type { Metadata } from "next";
import { poppins } from "./fonts";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sinking Funds",
  description: "Created by codemarns",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="select-none">
      <body className={`${poppins.className} antialiased`}>
        <div className="min-h-screen w-full grid grid-cols-[18rem,_1fr] bg-gradient-to-bl from-violet-50 to-fuchsia-50">
          <Sidebar />
          <main>
            <Header />
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
