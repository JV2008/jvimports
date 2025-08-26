import { Header } from "./Components";
import { Footer } from "./Components";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>   
      <Header/>
            {children}
       <Footer/>
      </body>
    </html>
  );
}
