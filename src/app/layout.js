import NavBar from "@/components/NavBar/NavBar";
import "./globals.css";

export const metadata = {
  title: "Library",
  description: "This blog is for learning science.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <NavBar />

        <main className="main">{children}</main>
      </body>
    </html>
  );
}
