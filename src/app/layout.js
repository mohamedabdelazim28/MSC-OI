import "./globals.css";
import "@/components/ComponentDemoShell/ComponentDemoShell.css";
import ClientLayout from "@/client-layout";
import { ViewTransitions } from "next-view-transitions";

export const metadata = {
  title: "MSC OI | Microsoft Student Clubs OI",
  description:
    "Educational and gamified learning platform for Microsoft Student Clubs OI.",
  icons: {
    icon: "/site-logo.png",
    shortcut: "/site-logo.png",
    apple: "/site-logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ViewTransitions>
          <ClientLayout>{children}</ClientLayout>
        </ViewTransitions>
      </body>
    </html>
  );
}
