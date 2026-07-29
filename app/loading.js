export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F4EF]">

      <div className="text-center">

        <div className="text-5xl animate-bounce">
          ☕
        </div>

        <h2 className="mt-4 text-2xl font-bold text-[#4E342E]">
          Brewing Your Experience...
        </h2>

        <div className="mt-6 w-12 h-12 border-4 border-[#C89B3C] border-t-transparent rounded-full animate-spin mx-auto">
        </div>

      </div>

    </div>
  );
}