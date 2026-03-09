import { useState } from "react";
import { Calendar as CalendarIcon, MapPin, Clock, Download, Search, CheckCircle, XCircle, FileText, Calculator } from "lucide-react";
import { Link } from "react-router";

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  description: string;
}

interface NIMStatus {
  nim: string;
  name: string;
  status: "active" | "inactive";
  period: string;
}

interface Document {
  id: number;
  title: string;
  type: string;
  date: string;
  size: string;
}

export function KalenderPage() {
  const [nimInput, setNimInput] = useState("");
  const [nimResult, setNimResult] = useState<NIMStatus | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const upcomingEvents: Event[] = [
    {
      id: 1,
      title: "Workshop Machine Learning",
      date: "15 Maret 2026",
      time: "13:00 - 16:00 WIB",
      location: "Auditorium Lt. 3",
      category: "Workshop",
      description: "Belajar dasar-dasar machine learning dan implementasinya.",
    },
    {
      id: 2,
      title: "Seminar Kewirausahaan Digital",
      date: "22 Maret 2026",
      time: "09:00 - 12:00 WIB",
      location: "Gedung Aula Utama",
      category: "Seminar",
      description: "Strategi membangun bisnis digital yang sukses.",
    },
    {
      id: 3,
      title: "Bakti Sosial Desa Binaan",
      date: "5 April 2026",
      time: "07:00 - 15:00 WIB",
      location: "Desa Suka Maju",
      category: "Sosial",
      description: "Kegiatan pengabdian masyarakat di desa binaan HIMA.",
    },
    {
      id: 4,
      title: "Kompetisi Inovasi Teknologi",
      date: "12 April 2026",
      time: "08:00 - 17:00 WIB",
      location: "Hall Kampus",
      category: "Kompetisi",
      description: "Lomba inovasi teknologi tingkat nasional.",
    },
    {
      id: 5,
      title: "Rapat Evaluasi Pengurus",
      date: "18 April 2026",
      time: "14:00 - 16:00 WIB",
      location: "Ruang Rapat HIMA",
      category: "Internal",
      description: "Evaluasi program kerja dan perencanaan ke depan.",
    },
    {
      id: 6,
      title: "Webinar Karir & Networking",
      date: "25 April 2026",
      time: "19:00 - 21:00 WIB",
      location: "Online via Zoom",
      category: "Webinar",
      description: "Tips membangun karir dan networking profesional.",
    },
  ];

  const documents: Document[] = [
    {
      id: 1,
      title: "RAB Workshop Digital Marketing 2026",
      type: "RAB",
      date: "28 Feb 2026",
      size: "245 KB",
    },
    {
      id: 2,
      title: "LPJ Seminar Nasional Teknologi",
      type: "LPJ",
      date: "20 Feb 2026",
      size: "1.2 MB",
    },
    {
      id: 3,
      title: "RAB Bakti Sosial Maret 2026",
      type: "RAB",
      date: "15 Feb 2026",
      size: "180 KB",
    },
    {
      id: 4,
      title: "LPJ Pelatihan Kepemimpinan",
      type: "LPJ",
      date: "1 Feb 2026",
      size: "890 KB",
    },
    {
      id: 5,
      title: "RAB Kompetisi Inovasi April 2026",
      type: "RAB",
      date: "25 Jan 2026",
      size: "320 KB",
    },
  ];

  // Mock NIM database
  const nimDatabase: { [key: string]: NIMStatus } = {
    "2024001": {
      nim: "2024001",
      name: "Ahmad Rizky Pratama",
      status: "active",
      period: "2024-2028",
    },
    "2024002": {
      nim: "2024002",
      name: "Siti Nurhaliza",
      status: "active",
      period: "2024-2028",
    },
    "2023015": {
      nim: "2023015",
      name: "Budi Santoso",
      status: "inactive",
      period: "2023-2027",
    },
  };

  const handleNIMCheck = () => {
    setIsSearching(true);
    setTimeout(() => {
      const result = nimDatabase[nimInput];
      if (result) {
        setNimResult(result);
      } else {
        setNimResult({
          nim: nimInput,
          name: "Tidak Ditemukan",
          status: "inactive",
          period: "-",
        });
      }
      setIsSearching(false);
    }, 800);
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      Workshop: "bg-blue-100 text-blue-700",
      Seminar: "bg-purple-100 text-purple-700",
      Sosial: "bg-green-100 text-green-700",
      Kompetisi: "bg-red-100 text-red-700",
      Internal: "bg-gray-100 text-gray-700",
      Webinar: "bg-indigo-100 text-indigo-700",
    };
    return colors[category] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-sm font-semibold mb-4">
            Kalender & Fasilitas
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0A2463] mb-4">
            Kalender Acara & Utilitas
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Lihat jadwal acara mendatang dan akses fasilitas publik HIMA.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - Calendar Events */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-[#0A2463] mb-6">Acara Mendatang</h2>
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-[#0A2463] to-[#1e3a8a] rounded-xl flex flex-col items-center justify-center text-white">
                    <span className="text-xs font-semibold">
                      {event.date.split(" ")[1].toUpperCase()}
                    </span>
                    <span className="text-2xl font-bold">{event.date.split(" ")[0]}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(
                          event.category
                        )}`}
                      >
                        {event.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0A2463] mb-2">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">{event.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock size={16} className="text-[#D4AF37]" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={16} className="text-[#D4AF37]" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar - Utilities */}
          <div className="space-y-6">
            {/* Document Generators */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#0A2463] mb-4 flex items-center gap-2">
                <Calculator size={24} />
                Generator Dokumen
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Buat dokumen kegiatan secara otomatis.
              </p>
              <div className="space-y-3">
                <Link
                  to="/generator/rab"
                  className="block w-full px-4 py-3 bg-gradient-to-r from-[#0A2463] to-[#1e3a8a] hover:from-[#081b4d] hover:to-[#162e70] text-white font-semibold rounded-lg transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span>Generator RAB</span>
                    <FileText size={18} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                  <p className="text-xs text-white/80 mt-1">
                    Rencana Anggaran Biaya
                  </p>
                </Link>
                <Link
                  to="/generator/lpj"
                  className="block w-full px-4 py-3 bg-gradient-to-r from-[#0A2463] to-[#1e3a8a] hover:from-[#081b4d] hover:to-[#162e70] text-white font-semibold rounded-lg transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span>Generator LPJ</span>
                    <FileText size={18} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                  <p className="text-xs text-white/80 mt-1">
                    Laporan Pertanggungjawaban
                  </p>
                </Link>
                <Link
                  to="/generator/rundown"
                  className="block w-full px-4 py-3 bg-gradient-to-r from-[#0A2463] to-[#1e3a8a] hover:from-[#081b4d] hover:to-[#162e70] text-white font-semibold rounded-lg transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span>Generator Rundown</span>
                    <Clock size={18} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                  <p className="text-xs text-white/80 mt-1">
                    Susunan Acara Kegiatan
                  </p>
                </Link>
              </div>
            </div>

            {/* NIM Status Checker */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#0A2463] mb-4">
                Cek Status Keanggotaan
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Masukkan NIM untuk memeriksa status keanggotaan HIMA.
              </p>
              <div className="space-y-3">
                <div className="relative">
                  <input
                    type="text"
                    value={nimInput}
                    onChange={(e) => setNimInput(e.target.value)}
                    placeholder="Masukkan NIM"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A2463] focus:border-transparent outline-none"
                  />
                </div>
                <button
                  onClick={handleNIMCheck}
                  disabled={!nimInput || isSearching}
                  className="w-full px-6 py-3 bg-[#0A2463] hover:bg-[#081b4d] text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSearching ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Memeriksa...
                    </>
                  ) : (
                    <>
                      <Search size={18} />
                      Periksa
                    </>
                  )}
                </button>
              </div>

              {/* NIM Result */}
              {nimResult && (
                <div
                  className={`mt-4 p-4 rounded-lg ${
                    nimResult.status === "active"
                      ? "bg-green-50 border border-green-200"
                      : "bg-red-50 border border-red-200"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {nimResult.status === "active" ? (
                      <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                    ) : (
                      <XCircle className="text-red-600 flex-shrink-0" size={24} />
                    )}
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 mb-1">
                        {nimResult.name}
                      </p>
                      <p className="text-sm text-gray-600">NIM: {nimResult.nim}</p>
                      <p className="text-sm text-gray-600">Periode: {nimResult.period}</p>
                      <p
                        className={`text-sm font-semibold mt-2 ${
                          nimResult.status === "active"
                            ? "text-green-700"
                            : "text-red-700"
                        }`}
                      >
                        Status:{" "}
                        {nimResult.status === "active" ? "Anggota Aktif" : "Tidak Aktif"}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Document Downloads */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#0A2463] mb-4">
                Unduh Dokumen
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Download RAB dan LPJ kegiatan HIMA.
              </p>
              <div className="space-y-3">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-[#D4AF37] hover:bg-gray-50 transition-colors group"
                  >
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className="w-10 h-10 bg-[#0A2463]/5 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="text-[#0A2463]" size={18} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-sm text-[#0A2463] truncate">
                          {doc.title}
                        </p>
                        <div className="flex gap-2 text-xs text-gray-500 mt-1">
                          <span className="px-2 py-0.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded font-semibold">
                            {doc.type}
                          </span>
                          <span>{doc.size}</span>
                          <span>•</span>
                          <span>{doc.date}</span>
                        </div>
                      </div>
                    </div>
                    <button className="flex-shrink-0 w-8 h-8 flex items-center justify-center hover:bg-[#0A2463] hover:text-white text-[#0A2463] rounded-lg transition-colors ml-2">
                      <Download size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}