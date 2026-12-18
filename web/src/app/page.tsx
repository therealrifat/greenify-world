import Navbar from "./component/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-semibold text-foreground">Home</h1>
        <p className="mt-2 text-muted-foreground">
          Welcome to Greenify World.
        </p>
      </main>
    </>
  );
}
