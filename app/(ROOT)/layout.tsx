import Navber from "./../Components/Navber";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="font-word-sans container mx-auto">
      <Navber />
      {children}
    </main>
  );
}
