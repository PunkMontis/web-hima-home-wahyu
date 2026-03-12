import { Mail, Linkedin } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PengurusData {
  name: string;
  role: string;
  photo: string;
  email?: string;
  linkedin?: string;
}

export function PengurusProfile() {
  const pengurus: PengurusData[] = [
    {
      name: "Ahmad Rizky Pratama",
      role: "Ketua Umum",
      photo: "https://images.unsplash.com/photo-1738566061505-556830f8b8f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhc2lhbiUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjUwMzU1OXww&ixlib=rb-4.1.0&q=80&w=1080",
      email: "ketua@hima.ac.id",
      linkedin: "#",
    },
    {
      name: "Siti Nurhaliza",
      role: "Wakil Ketua",
      photo: "https://images.unsplash.com/photo-1581065178026-390bc4e78dad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhc2lhbiUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcyNTEwNzczfDA&ixlib=rb-4.1.0&q=80&w=1080",
      email: "wakil@hima.ac.id",
      linkedin: "#",
    },
    {
      name: "Budi Santoso",
      role: "Sekretaris Umum",
      photo: "https://images.unsplash.com/photo-1770894807442-108cc33c0a7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB5b3VuZyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjU0NTcyNXww&ixlib=rb-4.1.0&q=80&w=1080",
      email: "sekretaris@hima.ac.id",
    },
    {
      name: "Dewi Lestari",
      role: "Bendahara",
      photo: "https://images.unsplash.com/photo-1762522921456-cdfe882d36c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB5b3VuZyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcyNDI0Nzk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      email: "bendahara@hima.ac.id",
    },
    {
      name: "Eko Prasetyo",
      role: "Koordinator Akademik",
      photo: "https://images.unsplash.com/photo-1600178572204-6ac8886aae63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcyNDUzNjY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      email: "akademik@hima.ac.id",
    },
    {
      name: "Farah Diba",
      role: "Koordinator Humas",
      photo: "https://images.unsplash.com/photo-1530281834572-02d15fa61f64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBlcnNvbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjQ0MzM0MXww&ixlib=rb-4.1.0&q=80&w=1080",
      email: "humas@hima.ac.id",
    },
    {
      name: "Gilang Ramadhan",
      role: "Koordinator Acara",
      photo: "https://images.unsplash.com/photo-1738566061505-556830f8b8f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhc2lhbiUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjUwMzU1OXww&ixlib=rb-4.1.0&q=80&w=1080",
      email: "acara@hima.ac.id",
    },
    {
      name: "Hani Syafira",
      role: "Koordinator Media",
      photo: "https://images.unsplash.com/photo-1581065178026-390bc4e78dad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhc2lhbiUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcyNTEwNzczfDA&ixlib=rb-4.1.0&q=80&w=1080",
      email: "media@hima.ac.id",
    },
    {
      name: "Irfan Hakim",
      role: "Koordinator Kewirausahaan",
      photo: "https://images.unsplash.com/photo-1770894807442-108cc33c0a7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB5b3VuZyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjU0NTcyNXww&ixlib=rb-4.1.0&q=80&w=1080",
      email: "kewirausahaan@hima.ac.id",
    },
  ];

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-sm font-semibold mb-4">
            Pengurus Periode 2025-2026
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0A2463] mb-4">
            Pengurus Aktif HIMA
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Kenali tim pengurus yang berdedikasi untuk memajukan organisasi
            dan melayani seluruh anggota HIMA.
          </p>
        </div>

        {/* Grid Pengurus */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pengurus.map((person, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group"
            >
              <div className="aspect-[3/4] overflow-hidden bg-gray-200 relative">
                <ImageWithFallback
                  src={person.photo}
                  alt={person.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl text-[#0A2463] mb-1">
                  {person.name}
                </h3>
                <p className="text-[#D4AF37] font-semibold mb-4">{person.role}</p>
                <div className="flex gap-3">
                  {person.email && (
                    <a
                      href={`mailto:${person.email}`}
                      className="flex items-center justify-center w-10 h-10 bg-[#0A2463]/5 hover:bg-[#0A2463] hover:text-white text-[#0A2463] rounded-lg transition-colors"
                    >
                      <Mail size={18} />
                    </a>
                  )}
                  {person.linkedin && (
                    <a
                      href={person.linkedin}
                      className="flex items-center justify-center w-10 h-10 bg-[#0A2463]/5 hover:bg-[#0A2463] hover:text-white text-[#0A2463] rounded-lg transition-colors"
                    >
                      <Linkedin size={18} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
