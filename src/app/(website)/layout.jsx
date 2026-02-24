import"../globals.css"
import { Source_Sans_3 } from "next/font/google";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-source-sans",
});

export default function RootLayout({children}) {
  return (
    <html className={sourceSans.variable}>
        <body className="font-sans">
            {children}
        </body>
    </html>
  )
}

