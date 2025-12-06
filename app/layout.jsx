
import './globals.css';

export const metadata = {
  title: 'Hoodie Haven',
  description: 'Discover your perfect hoodie at Hoodie Haven. Stylish, comfortable, and perfect for any occasion.',
  keywords: ["hoodies", "fashion", "comfortable hoodies", "stylish hoodies", "trendy apparel"],
  openGraph: {
    title: 'Hoodie Haven',
    description: 'Discover your perfect hoodie at Hoodie Haven. Stylish, comfortable, and perfect for any occasion.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
