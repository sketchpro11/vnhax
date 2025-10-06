import DrawingBoard from "./drawing-board";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="flex w-full max-w-7xl flex-col gap-4" style={{ height: 'calc(100vh - 4rem)' }}>
        <div className="text-center">
            <h1 className="text-3xl font-headline font-bold text-foreground sm:text-4xl">
            BlankCanvas
            </h1>
            <p className="mt-2 text-muted-foreground">
            Unleash your creativity. A simple digital canvas.
            </p>
        </div>
        <DrawingBoard />
      </div>
    </main>
  );
}
