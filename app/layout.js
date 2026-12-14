import "./globals.css";

export const metadata = {
  title: "Waypave Signature Cleaning | Premium Cleaning in Ibeju Lekki",
  description: "Premium residential, commercial, post-construction cleaning and fumigation in Ibeju Lekki, Lekki and Lagos. Request a free quote from Waypave Signature Cleaning.",
  icons: {
    icon: { url: "/waypave-icon.png", type: "image/png", sizes: "180x180" },
    apple: "/waypave-icon.png"
  },
  openGraph: {
    title: "Waypave Signature Cleaning",
    description: "Premium cleaning solutions in Ibeju Lekki, Lekki and Lagos. Leave your dust to us.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
