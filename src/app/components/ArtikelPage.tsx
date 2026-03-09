import { useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Article {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  thumbnail: string;
  readTime: string;
}

export function ArtikelPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 9;

  // Mock data - In production, this would come from a database
  const allArticles: Article[] = [
    {
      id: 1,
      title: "Workshop Digital Marketing: Tingkatkan Skill di Era Digital",
      excerpt: "HIMA mengadakan workshop digital marketing yang diikuti oleh 100+ peserta untuk meningkatkan kompetensi di bidang pemasaran digital.",
      date: "28 Februari 2026",
      category: "Workshop",
      thumbnail: "https://images.unsplash.com/photo-1759456629213-3db5a7bb53ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHdvcmtzaG9wJTIwc2VtaW5hcnxlbnwxfHx8fDE3NzI0NDUxODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "5 menit",
    },
    {
      id: 2,
      title: "Rapat Koordinasi Pengurus: Evaluasi Program Kerja Semester 1",
      excerpt: "Pengurus HIMA mengadakan rapat koordinasi untuk mengevaluasi program kerja semester 1 dan merencanakan kegiatan semester berikutnya.",
      date: "25 Februari 2026",
      category: "Organisasi",
      thumbnail: "https://images.unsplash.com/photo-1739298061707-cefee19941b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG1lZXRpbmd8ZW58MXx8fHwxNzcyNDU3NzUyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "3 menit",
    },
    {
      id: 3,
      title: "Seminar Nasional: Inovasi Teknologi untuk Masa Depan",
      excerpt: "HIMA berhasil menyelenggarakan seminar nasional dengan menghadirkan pembicara dari berbagai universitas terkemuka di Indonesia.",
      date: "20 Februari 2026",
      category: "Seminar",
      thumbnail: "https://images.unsplash.com/photo-1561089489-f13d5e730d72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY29uZmVyZW5jZSUyMGV2ZW50fGVufDF8fHx8MTc3MjU0NjA1N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "7 menit",
    },
    {
      id: 4,
      title: "Kuliah Tamu: Strategi Membangun Startup di Indonesia",
      excerpt: "Mahasiswa antusias mengikuti kuliah tamu tentang strategi membangun startup yang disampaikan oleh founder startup unicorn.",
      date: "15 Februari 2026",
      category: "Akademik",
      thumbnail: "https://images.unsplash.com/photo-1759922378146-8e143fb47cd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2FkZW1pYyUyMHByZXNlbnRhdGlvbiUyMGxlY3R1cmV8ZW58MXx8fHwxNzcyNTQ2MDU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "6 menit",
    },
    {
      id: 5,
      title: "Bakti Sosial: HIMA Peduli Masyarakat Sekitar Kampus",
      excerpt: "Kegiatan bakti sosial dilaksanakan sebagai wujud kepedulian HIMA terhadap masyarakat di sekitar lingkungan kampus.",
      date: "10 Februari 2026",
      category: "Sosial",
      thumbnail: "https://images.unsplash.com/photo-1758936382103-c1dbffcea2ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1wdXMlMjBjb21tdW5pdHklMjBhY3Rpdml0eXxlbnwxfHx8fDE3NzI1NDYwNTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "4 menit",
    },
    {
      id: 6,
      title: "Prestasi Gemilang: Mahasiswa HIMA Raih Juara Kompetisi Nasional",
      excerpt: "Tim dari HIMA berhasil meraih juara 1 dalam kompetisi inovasi teknologi tingkat nasional yang diikuti 50 universitas.",
      date: "5 Februari 2026",
      category: "Prestasi",
      thumbnail: "https://images.unsplash.com/photo-1770208524687-9ed3dfa80c7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwYWNoaWV2ZW1lbnQlMjBhd2FyZHxlbnwxfHx8fDE3NzI1NDYwNTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "5 menit",
    },
    {
      id: 7,
      title: "Pelatihan Kepemimpinan: Membentuk Karakter Pemimpin Masa Depan",
      excerpt: "Program pelatihan kepemimpinan diikuti oleh 80 peserta untuk mengembangkan soft skill dan karakter kepemimpinan.",
      date: "1 Februari 2026",
      category: "Workshop",
      thumbnail: "https://images.unsplash.com/photo-1759456629213-3db5a7bb53ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHdvcmtzaG9wJTIwc2VtaW5hcnxlbnwxfHx8fDE3NzI0NDUxODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "6 menit",
    },
    {
      id: 8,
      title: "Diskusi Panel: Masa Depan Pendidikan di Era AI",
      excerpt: "HIMA menghadirkan panel diskusi dengan akademisi dan praktisi untuk membahas peran AI dalam pendidikan.",
      date: "28 Januari 2026",
      category: "Seminar",
      thumbnail: "https://images.unsplash.com/photo-1739298061707-cefee19941b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG1lZXRpbmd8ZW58MXx8fHwxNzcyNDU3NzUyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "8 menit",
    },
    {
      id: 9,
      title: "Open Recruitment: Bergabunglah dengan Tim HIMA 2026",
      excerpt: "HIMA membuka kesempatan bagi mahasiswa untuk bergabung menjadi bagian dari tim pengurus periode 2026-2027.",
      date: "25 Januari 2026",
      category: "Organisasi",
      thumbnail: "https://images.unsplash.com/photo-1561089489-f13d5e730d72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY29uZmVyZW5jZSUyMGV2ZW50fGVufDF8fHx8MTc3MjU0NjA1N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "4 menit",
    },
    {
      id: 10,
      title: "Studi Banding: Kunjungan ke Universitas Partner",
      excerpt: "Delegasi HIMA melakukan studi banding ke universitas partner untuk berbagi best practices organisasi mahasiswa.",
      date: "20 Januari 2026",
      category: "Organisasi",
      thumbnail: "https://images.unsplash.com/photo-1758936382103-c1dbffcea2ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1wdXMlMjBjb21tdW5pdHklMjBhY3Rpdml0eXxlbnwxfHx8fDE3NzI1NDYwNTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "5 menit",
    },
    {
      id: 11,
      title: "Webinar Internasional: Global Trends in Higher Education",
      excerpt: "Mahasiswa berkesempatan mengikuti webinar internasional dengan pembicara dari berbagai negara.",
      date: "15 Januari 2026",
      category: "Seminar",
      thumbnail: "https://images.unsplash.com/photo-1759922378146-8e143fb47cd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2FkZW1pYyUyMHByZXNlbnRhdGlvbiUyMGxlY3R1cmV8ZW58MXx8fHwxNzcyNTQ2MDU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "7 menit",
    },
    {
      id: 12,
      title: "Festival Budaya: Merayakan Keberagaman Indonesia",
      excerpt: "HIMA menyelenggarakan festival budaya yang menampilkan kesenian dari berbagai daerah di Indonesia.",
      date: "10 Januari 2026",
      category: "Acara",
      thumbnail: "https://images.unsplash.com/photo-1770208524687-9ed3dfa80c7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwYWNoaWV2ZW1lbnQlMjBhd2FyZHxlbnwxfHx8fDE3NzI1NDYwNTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "6 menit",
    },
  ];

  // Calculate pagination
  const totalPages = Math.ceil(allArticles.length / articlesPerPage);
  const indexOfLastArticle = currentPage * articlesPerPage;
  const indexOfFirstArticle = indexOfLastArticle - articlesPerPage;
  const currentArticles = allArticles.slice(indexOfFirstArticle, indexOfLastArticle);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPagination = () => {
    const pages = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
      }
    }

    return pages;
  };

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-sm font-semibold mb-4">
            Blog & Artikel
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0A2463] mb-4">
            Berita & Artikel HIMA
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Ikuti perkembangan dan kegiatan terbaru dari HIMA Universitas.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {currentArticles.map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group"
            >
              <div className="aspect-video overflow-hidden bg-gray-200">
                <ImageWithFallback
                  src={article.thumbnail}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-xs font-semibold">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{article.date}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#0A2463] mb-2 line-clamp-2 group-hover:text-[#D4AF37] transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <button className="text-[#0A2463] font-semibold text-sm hover:text-[#D4AF37] transition-colors">
                    Baca Selengkapnya →
                  </button>
                  <div className="flex items-center gap-1 text-gray-500 text-xs">
                    <Clock size={14} />
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-lg bg-white border border-gray-300 text-[#0A2463] font-semibold hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={20} />
          </button>

          {renderPagination().map((page, index) => (
            <button
              key={index}
              onClick={() => typeof page === "number" && handlePageChange(page)}
              disabled={page === "..."}
              className={`min-w-[40px] h-[40px] rounded-lg font-semibold transition-colors ${
                page === currentPage
                  ? "bg-[#0A2463] text-white"
                  : page === "..."
                  ? "bg-transparent text-gray-400 cursor-default"
                  : "bg-white border border-gray-300 text-[#0A2463] hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-lg bg-white border border-gray-300 text-[#0A2463] font-semibold hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <p className="text-center text-gray-500 text-sm mt-4">
          Menampilkan {indexOfFirstArticle + 1}-{Math.min(indexOfLastArticle, allArticles.length)} dari {allArticles.length} artikel
        </p>
      </div>
    </div>
  );
}
