import Navbar from "./_components/Navbar";

export default function LayoutPublic({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-evliqBackground">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
