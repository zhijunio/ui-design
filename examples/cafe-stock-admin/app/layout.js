import "./globals.css";
import WorkspaceShell from "../components/WorkspaceShell";

export const metadata = {
  title: "豆仓 · 门店库存",
  description: "咖啡店库存与采购工作台",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        <WorkspaceShell>{children}</WorkspaceShell>
      </body>
    </html>
  );
}
