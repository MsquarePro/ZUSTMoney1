import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolsLayout from "@/components/tools/ToolsLayout";

export default function ToolsRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-16" style={{ background: '#0A0F1E' }}>
        <ToolsLayout>{children}</ToolsLayout>
      </div>
      <Footer />
    </>
  );
}
