import localFont from "next/font/local";
import "./globals.css";

const switzer = localFont({
  src: [
    {
      path: "../../public/fonts/Switzer_Complete/Switzer_Complete/Fonts/WEB/fonts/Switzer-Variable.woff2",
      style: "normal",
    },
    {
      path: "../../public/fonts/Switzer_Complete/Switzer_Complete/Fonts/WEB/fonts/Switzer-VariableItalic.woff2",
      style: "italic",
    }
  ],
  variable: "--font-switzer",
});

export const metadata = {
  title: "InclusivAll | Turnkey Inclusive Infrastructure & Accessibility Compliance",
  description: "Helping Indian educational institutions and corporates achieve RPwD Act 2016 and NEP 2020 compliance with barrier-free physical spaces, staff training, and assistive tools.",
  keywords: "inclusive infrastructure, CWSN, RPwD Act 2016 compliance, NEP 2020 educational accessibility, school retrofitting, accessibility auditing, barrier-free design, Schedule VII CSR, SROI",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${switzer.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

