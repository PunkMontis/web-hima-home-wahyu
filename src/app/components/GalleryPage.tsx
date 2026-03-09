import { useState } from "react";
import Masonry from "react-responsive-masonry";
import { X, User, Calendar } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface GalleryItem {
  id: number;
  title: string;
  student: string;
  category: string;
  date: string;
  image: string;
  description: string;
}

export function GalleryPage() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: "Proyek Inovasi IoT Smart Home",
      student: "Ahmad Rizky & Tim",
      category: "Teknologi",
      date: "Februari 2026",
      image: "https://images.unsplash.com/photo-1771454835499-778c63cf25ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwaW5ub3ZhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcyNTQ2MTAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Sistem smart home berbasis IoT untuk efisiensi energi rumah tangga.",
    },
    {
      id: 2,
      title: "Desain Poster Campaign Lingkungan",
      student: "Siti Nurhaliza",
      category: "Desain Grafis",
      date: "Februari 2026",
      image: "https://images.unsplash.com/photo-1763575647131-fea35b69e7d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHN0dWRlbnQlMjBwcm9qZWN0fGVufDF8fHx8MTc3MjU0NjEwMHww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Kampanye visual untuk meningkatkan kesadaran lingkungan.",
    },
    {
      id: 3,
      title: "Portfolio Desain UI/UX Mobile App",
      student: "Budi Santoso",
      category: "UI/UX Design",
      date: "Januari 2026",
      image: "https://images.unsplash.com/photo-1616002430110-ab30442021fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBwb3J0Zm9saW8lMjBzaG93Y2FzZXxlbnwxfHx8fDE3NzI0NjI1NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Desain antarmuka aplikasi mobile untuk e-learning.",
    },
    {
      id: 4,
      title: "Maket Arsitektur Gedung Kampus",
      student: "Dewi Lestari",
      category: "Arsitektur",
      date: "Januari 2026",
      image: "https://images.unsplash.com/photo-1763989196662-dc45e0cfc6a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmUlMjBtb2RlbCUyMGRpc3BsYXl8ZW58MXx8fHwxNzcyNTQ2MTAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Desain konsep gedung kampus modern berkelanjutan.",
    },
    {
      id: 5,
      title: "Pameran Karya Seni Mahasiswa",
      student: "Eko Prasetyo",
      category: "Seni Rupa",
      date: "Desember 2025",
      image: "https://images.unsplash.com/photo-1569342380852-035f42d9ca41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBleGhpYml0aW9uJTIwZ2FsbGVyeXxlbnwxfHx8fDE3NzI1MjcxNDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Koleksi karya seni kontemporer dari mahasiswa HIMA.",
    },
    {
      id: 6,
      title: "Poster Penelitian Machine Learning",
      student: "Farah Diba",
      category: "Penelitian",
      date: "Desember 2025",
      image: "https://images.unsplash.com/photo-1771344488060-f6b32a503b34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNlYXJjaCUyMHByZXNlbnRhdGlvbiUyMHBvc3RlcnxlbnwxfHx8fDE3NzI1NDYxMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Penelitian tentang implementasi machine learning dalam pendidikan.",
    },
    {
      id: 7,
      title: "Proyek Web Development E-Commerce",
      student: "Gilang Ramadhan",
      category: "Web Development",
      date: "November 2025",
      image: "https://images.unsplash.com/photo-1763575647131-fea35b69e7d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHN0dWRlbnQlMjBwcm9qZWN0fGVufDF8fHx8MTc3MjU0NjEwMHww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Platform e-commerce untuk mendukung UMKM lokal.",
    },
    {
      id: 8,
      title: "Fotografi Dokumenter Kampus",
      student: "Hani Syafira",
      category: "Fotografi",
      date: "November 2025",
      image: "https://images.unsplash.com/photo-1616002430110-ab30442021fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBwb3J0Zm9saW8lMjBzaG93Y2FzZXxlbnwxfHx8fDE3NzI0NjI1NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Seri foto yang menangkap kehidupan kampus sehari-hari.",
    },
    {
      id: 9,
      title: "Animasi 3D Simulasi Fisika",
      student: "Irfan Hakim",
      category: "Animasi",
      date: "Oktober 2025",
      image: "https://images.unsplash.com/photo-1771454835499-778c63cf25ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwaW5ub3ZhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcyNTQ2MTAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Animasi edukatif untuk menjelaskan konsep fisika kompleks.",
    },
    {
      id: 10,
      title: "Infografis Data Statistik Mahasiswa",
      student: "Joko Widodo",
      category: "Data Visualization",
      date: "Oktober 2025",
      image: "https://images.unsplash.com/photo-1569342380852-035f42d9ca41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBleGhpYml0aW9uJTIwZ2FsbGVyeXxlbnwxfHx8fDE3NzI1MjcxNDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Visualisasi data demografi dan prestasi mahasiswa.",
    },
    {
      id: 11,
      title: "Logo & Brand Identity UMKM",
      student: "Kartika Sari",
      category: "Branding",
      date: "September 2025",
      image: "https://images.unsplash.com/photo-1763989196662-dc45e0cfc6a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmUlMjBtb2RlbCUyMGRpc3BsYXl8ZW58MXx8fHwxNzcyNTQ2MTAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Desain identitas visual untuk klien UMKM lokal.",
    },
    {
      id: 12,
      title: "Video Dokumenter Lingkungan",
      student: "Lina Marlina",
      category: "Videografi",
      date: "September 2025",
      image: "https://images.unsplash.com/photo-1771344488060-f6b32a503b34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNlYXJjaCUyMHByZXNlbnRhdGlvbiUyMHBvc3RlcnxlbnwxfHx8fDE3NzI1NDYxMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Dokumenter tentang upaya konservasi lingkungan di Indonesia.",
    },
  ];

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-sm font-semibold mb-4">
            Karya Mahasiswa
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0A2463] mb-4">
            Galeri Proyek Mahasiswa
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Jelajahi portofolio dan proyek kreatif dari mahasiswa HIMA Universitas.
          </p>
        </div>

        {/* Masonry Gallery */}
        <Masonry columnsCount={3} gutter="1.5rem" className="max-w-7xl mx-auto">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
            >
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform">
                  <p className="text-sm font-semibold">{item.category}</p>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-[#0A2463] mb-2 line-clamp-2">
                  {item.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <User size={14} />
                  <span className="line-clamp-1">{item.student}</span>
                </div>
              </div>
            </div>
          ))}
        </Masonry>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between z-10">
              <h3 className="font-bold text-xl text-[#0A2463]">Detail Proyek</h3>
              <button
                onClick={() => setSelectedItem(null)}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="text-gray-600" size={24} />
              </button>
            </div>
            <div className="p-6">
              <div className="aspect-video overflow-hidden rounded-xl bg-gray-200 mb-6">
                <ImageWithFallback
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <span className="inline-block px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-sm font-semibold mb-3">
                    {selectedItem.category}
                  </span>
                  <h2 className="text-2xl font-bold text-[#0A2463] mb-2">
                    {selectedItem.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    {selectedItem.description}
                  </p>
                </div>
                <div className="flex items-center gap-6 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2 text-gray-600">
                    <User size={18} className="text-[#D4AF37]" />
                    <span className="font-semibold">{selectedItem.student}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar size={18} className="text-[#D4AF37]" />
                    <span>{selectedItem.date}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
