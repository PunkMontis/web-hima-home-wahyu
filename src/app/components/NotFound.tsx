import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <div className="mb-8">
          <div className="text-[#0A2463] text-9xl font-bold mb-4">404</div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#0A2463] mb-4">
            Halaman Tidak Ditemukan
          </h1>
          <p className="text-gray-600 text-lg">
            Maaf, halaman yang Anda cari tidak dapat ditemukan atau telah dipindahkan.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0A2463] hover:bg-[#081b4d] text-white font-semibold rounded-lg transition-colors"
          >
            <Home size={20} />
            Kembali ke Beranda
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-gray-50 text-[#0A2463] font-semibold rounded-lg border-2 border-[#0A2463] transition-colors"
          >
            <ArrowLeft size={20} />
            Halaman Sebelumnya
          </button>
        </div>
      </div>
    </div>
  );
}
