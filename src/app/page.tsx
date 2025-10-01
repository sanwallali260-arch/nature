// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-green-50 p-8">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-green-900 mb-4">
        Embrace Nature
      </h1>

      {/* Subtext */}
      <p className="text-lg text-green-700 mb-6 text-center max-w-xl">
        Breathe in the fresh air, feel the calm of the forest,  
        and reconnect with the beauty of the natural world.
      </p>

      {/* Picture */}
      <img
        src="/nature.jpg"
        alt="Nature"
        className="max-w-3xl w-full rounded-2xl shadow-lg"
      />
    </main>
  );
}
