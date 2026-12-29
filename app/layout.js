import "@/app/_styles/globals.css";
import Header from "./_components/Header";
import { Analytics } from "@vercel/analytics/next";

// import { Roboto } from "next/font/google";
import { Dancing_Script } from "next/font/google";
import Footer from "./_components/Footer";

// const roboto = Roboto({
//   subsets: ["latin"],
//   display: "swap",
//   weight: "500",
//   variable: "--font-roboto",
// });

const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-dancing",
});

export const metadata = {
  title: {
    template: "%s / Laxita Jain",
    default: "Laxita Jain",
  },
  description: "A Portfolio Website.",
};

export const viewport = {
  themeColor: "#404257",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={` ${dancing.variable} bg-primary-90 text-accent-100 min-h-screen flex flex-col antialiased relative overflow-x-hidden`}
      >
        <Header />
        <div className="flex-1 sm:mt-8 px-4 pt-24 sm:pt-32 pb-6 flex flex-col mb-4">
          <main className="max-w-7xl  mx-auto w-full">{children}</main>
        </div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
