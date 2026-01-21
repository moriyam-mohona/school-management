import { Inter } from "next/font/google";
import AntdRegistry from "@/lib/AntdRegistry";
import { ConfigProvider } from "antd";
import theme from '@/theme/themeConfig';
import './globals.css';

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Storage Scholars",
  description: "Student Storage and Moving Services",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} text-base`}>
        <AntdRegistry>
          <ConfigProvider theme={theme}>
            {children}
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
