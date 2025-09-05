import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "My PWA App",
  description: "A Progressive Web App built with Next.js 15 and Bootstrap",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1c1c1c" />
      </head>
      <body>
        <Navbar />
        <main className="container py-5">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
