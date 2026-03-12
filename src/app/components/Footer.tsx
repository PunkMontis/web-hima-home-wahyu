import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0A2463] text-white">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#D4AF37] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">H</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg">HIMA</span>
                <span className="text-[#D4AF37] text-xs">Universitas</span>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Himpunan Mahasiswa yang berkomitmen untuk mengembangkan potensi
              dan prestasi mahasiswa di lingkungan kampus.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Tautan Cepat</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/profil" className="text-white/80 hover:text-[#D4AF37] transition-colors">
                  Profil Pengurus
                </a>
              </li>
              <li>
                <a href="/artikel" className="text-white/80 hover:text-[#D4AF37] transition-colors">
                  Artikel & Berita
                </a>
              </li>
              <li>
                <a href="/galeri" className="text-white/80 hover:text-[#D4AF37] transition-colors">
                  Galeri Mahasiswa
                </a>
              </li>
              <li>
                <a href="/kalender" className="text-white/80 hover:text-[#D4AF37] transition-colors">
                  Kalender Acara
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Kontak Kami</h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0 text-[#D4AF37]" />
                <span>Jl. Pendidikan No. 123, Jakarta Selatan</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="flex-shrink-0 text-[#D4AF37]" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="flex-shrink-0 text-[#D4AF37]" />
                <span>info@hima-univ.ac.id</span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex gap-3 mt-4">
              <a
                href="#"
                className="w-8 h-8 bg-white/10 hover:bg-[#D4AF37] rounded-lg flex items-center justify-center transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-white/10 hover:bg-[#D4AF37] rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-white/10 hover:bg-[#D4AF37] rounded-lg flex items-center justify-center transition-colors"
              >
                <Twitter size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
          <p>© 2026 HIMA Universitas. All rights reserved.</p>
          <p className="text-[#D4AF37]">Powered by Mekonomori</p>
        </div>
      </div>
    </footer>
  );
}
