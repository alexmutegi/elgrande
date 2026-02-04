import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "El Grande | Global Beverage Powerhouse",
  description: "World-class alcoholic and non-alcoholic beverages from Africa",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="pt-14 sm:pt-16 md:pt-20 min-h-screen w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
