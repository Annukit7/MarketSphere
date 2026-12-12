import "./globals.css";
export const metadata = { title: "MarketSphere | Marketplace", description: "Multi-vendor commerce platform" };
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
