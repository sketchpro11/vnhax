import DrawingBoard from "./drawing-board";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="flex w-full max-w-7xl flex-col gap-4" style={{ height: 'calc(100vh - 4rem)' }}>
        <DrawingBoard />
      </div>
    </main>
  );
}
