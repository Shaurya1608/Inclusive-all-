import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: 'swap',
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
      className={`${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}

