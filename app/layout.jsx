import "./globals.css";
import { FaFacebookMessenger } from "react-icons/fa";
export const metadata = {
  title: "Zaya | Websites, Chatbots, Automations",
  description:
    "Modern websites, AI chatbots, and automation systems for growing businesses.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
