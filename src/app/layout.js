import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin","latin-ext"],
  weight:["100","200","300","400","500","600","700","800","900"]
});


export const metadata = {
  title: "Clicon E-commerce",
  description: "Clicon E-commerce app with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} font-poppins`}
      >
        {children}
      </body>
    </html>
  );
}
