import WatchComponent from "./components/watch-component/watchComponent";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="flex z-10 flex-col w-full max-w-5xl items-center justify-center font-mono text-sm lg:flex">
        <h1 className="text-3xl font-semibold">Welcome to the Watch App</h1>
        <WatchComponent />
      </div>
    </main>
  );
}
