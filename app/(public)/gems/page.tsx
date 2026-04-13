import GemIndustryPage from "../_components/GemIndustryPage";
import Navbar from "../_components/Navbar";
import Footer from "../_components/Footer";

export const metadata = {
  title: "Gem & Jewelry Software | Evliq Labs",
  description: "Custom software for gemstone dealers, exporters, and jewelry shops in Sri Lanka.",
};

export default function GemsPage() {
  return (
    <>
      <Navbar />
      <GemIndustryPage />
      <Footer />
    </>
  );
}
