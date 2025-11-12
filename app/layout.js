import { Outfit, Ovo } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});

const ovo = Ovo({
  subsets: ["latin"],
  weight: ["400"]
});



export const metadata = {
  title: "Ritik Kumar Verma | Fullstack Developer",
  icons: {
    icon: "/lettermarkLogo.png",
  },
  description: "Portfolio of Ritik Kumar Verma — React, Next.js, and Node.js developer building scalable fullstack web apps.",
  keywords: ["Ritik Kumar Verma", "Fullstack Developer", "React", "Next.js", "Node.js", "Portfolio", "Web Developer India"],
  authors: [{ name: "Ritik Kumar Verma", url: "https://yourdomain.com" }],
  creator: "Ritik Kumar Verma",
  metadataBase: new URL("https://yourdomain.com"),
  openGraph: {
    title: "Ritik Kumar Verma | Fullstack Developer",
    description: "Explore my portfolio showcasing fullstack projects built with React, Next.js, and Node.js.",
    url: "https://yourdomain.com",
    siteName: "Ritik Kumar Verma Portfolio",
    images: [
      {
        url: "/lettermarkLogo.png",
        width: 1200,
        height: 630,
        alt: "Ritik Kumar Verma Portfolio",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body
        className={`${outfit.className} ${ovo.className} antialiased leading-8 overflow-x-hidden dark:bg-darkTheme dark:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
