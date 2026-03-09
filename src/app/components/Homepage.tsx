import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ChevronLeft, ChevronRight, Calendar, Users, Award, BookOpen } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

function CustomPrevArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all"
    >
      <ChevronLeft className="text-[#0A2463]" size={24} />
    </button>
  );
}

function CustomNextArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all"
    >
      <ChevronRight className="text-[#0A2463]" size={24} />
    </button>
  );
}

export function Homepage() {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
    appendDots: (dots: any) => (
      <div className="bottom-6">
        <ul className="flex gap-2 justify-center">{dots}</ul>
      </div>
    ),
    customPaging: () => (
      <div className="w-3 h-3 bg-white/50 hover:bg-white rounded-full transition-all cursor-pointer" />
    ),
  };

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1762158007836-25d13ab34c1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjBtZWV0aW5nJTIwZGlzY3Vzc2lvbnxlbnwxfHx8fDE3NzI1NDU5OTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Membangun Masa Depan Bersama",
      subtitle: "Himpunan Mahasiswa Penggerak Inovasi dan Prestasi",
      cta: "Gabung Sekarang",
    },
    {
      image: "https://images.unsplash.com/photo-1770827401349-3499200c5e61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYW1wdXMlMjBidWlsZGluZ3xlbnwxfHx8fDE3NzI0MzYzMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Acara & Kegiatan 2026",
      subtitle: "Ikuti berbagai program pengembangan diri dan networking",
      cta: "Lihat Kalender",
    },
    {
      image: "https://images.unsplash.com/photo-1653250198948-1405af521dbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwZ3JhZHVhdGlvbiUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc3MjU0NTk5OHww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Raih Prestasi Bersama",
      subtitle: "Wadah pengembangan potensi akademik dan non-akademik",
      cta: "Pelajari Lebih Lanjut",
    },
  ];

  const stats = [
    { icon: Users, value: "500+", label: "Anggota Aktif" },
    { icon: Calendar, value: "50+", label: "Acara per Tahun" },
    { icon: Award, value: "25+", label: "Prestasi Diraih" },
    { icon: BookOpen, value: "100+", label: "Program Kerja" },
  ];

  return (
    <div>
      {/* Hero Slider */}
      <section className="relative">
        <Slider {...sliderSettings}>
          {slides.map((slide, index) => (
            <div key={index} className="relative">
              <div className="relative h-[500px] md:h-[600px] overflow-hidden">
                <ImageWithFallback
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A2463]/90 to-[#0A2463]/50" />
                <div className="absolute inset-0 flex items-center">
                  <div className="container mx-auto px-4 lg:px-8">
                    <div className="max-w-2xl text-white">
                      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                        {slide.title}
                      </h1>
                      <p className="text-lg md:text-xl mb-8 text-white/90">
                        {slide.subtitle}
                      </p>
                      <button className="px-8 py-3 bg-[#D4AF37] hover:bg-[#bf9b2f] text-white font-semibold rounded-lg transition-colors shadow-lg">
                        {slide.cta}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#0A2463]/5 rounded-full mb-4">
                  <stat.icon className="text-[#0A2463]" size={32} />
                </div>
                <div className="text-3xl font-bold text-[#0A2463] mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-4 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-sm font-semibold mb-6">
              Tentang Kami
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A2463] mb-6">
              Himpunan Mahasiswa Jurusan Informatika
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              HIMA adalah organisasi kemahasiswaan yang bertujuan untuk mengembangkan
              potensi mahasiswa melalui berbagai program akademik dan non-akademik.
              Kami berkomitmen untuk menciptakan lingkungan yang kondusif bagi
              pertumbuhan intelektual, sosial, dan profesional setiap anggota.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              HIMA telah menjadi wadah bagi
              mahasiswa untuk berinovasi, berkolaborasi, dan meraih prestasi. Mari bergabung bersama kami
              dalam membangun masa depan yang lebih baik.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="/profil"
                className="px-8 py-3 bg-[#0A2463] hover:bg-[#081b4d] text-white font-semibold rounded-lg transition-colors"
              >
                Lihat Pengurus
              </a>
              <a
                href="/artikel"
                className="px-8 py-3 bg-white hover:bg-gray-50 text-[#0A2463] font-semibold rounded-lg border-2 border-[#0A2463] transition-colors"
              >
                Baca Artikel
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-[#0A2463] to-[#1e3a8a] p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-4">Visi</h3>
              <p className="leading-relaxed text-white/90">
                Menjadi organisasi yang mendorong  pengembangan potensi mahasiswa informatika serta menjadi wahana kolaborasi, inovasi, dan pendorong perkembangan teknologi informasi di kalangan mahasiswa.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#D4AF37] to-[#bf9b2f] p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-4">Misi</h3>
              <ul className="space-y-2 text-white/90">
                <li>• Mewujudkan HMJ Informatika STT Ronggolawe yang berisi pribadi amanah dan bertanggung 
jawab berlandaskan ketuhanan dan kekeluargaan.</li>
                <li>• Mampu membuat dan melaksanakan program HMJ Informatika STT Ronggolawe yang 
bermanfaat secara luas</li>
                <li>• Bisa membangun dan mengkoordinasi seluruh departemen di HMJ Informatika STT 
Ronggolawe.</li>
                <li>•Melayani dan memberikan manfaat baik kepada anggota HMJ maupun masyarakat</li>
                <li>•Menjadikan wadah komunikasi antar mahasiswa Informatika. </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
