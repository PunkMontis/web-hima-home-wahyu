import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchNim, setSearchNim] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<any>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/", label: "Beranda" },
    { to: "/profil", label: "Profil" },
    { to: "/artikel", label: "Artikel" },
    { to: "/galeri", label: "Galeri" },
    { to: "/kalender", label: "Kalender" },
  ];

  const handleSearch = () => {
    if (!searchNim.trim()) return;

    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setSearchResult({
        nim: searchNim,
        nama: "Ahmad Budi Santoso",
        programStudi: "Teknik Informatika",
        angkatan: "2022",
        status: "Aktif"
      });
      setIsSearching(false);
    }, 800);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    // Optional: reset search when closed
    setTimeout(() => {
      setSearchNim("");
      setSearchResult(null);
    }, 300);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
          }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/logo-hmj.png"
                alt="Logo HMJ-I"
                className="w-12 h-12 object-contain rounded-full bg-white p-0.5 shadow-sm"
              />
              <div className="flex flex-col">
                <span className="text-[#0A2463] font-bold text-lg leading-none">HMJ-I</span>
                <span className="text-[#D4AF37] text-[13px] font-semibold tracking-wide mt-0.5 whitespace-nowrap">STT Ronggolawe</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-sm font-medium transition-colors relative py-2 ${location.pathname === link.to
                    ? "text-[#0A2463]"
                    : "text-gray-600 hover:text-[#0A2463]"
                    }`}
                >
                  {link.label}
                  {location.pathname === link.to && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#D4AF37]"></span>
                  )}
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="hidden md:block px-6 py-2.5 bg-[#D4AF37] text-white text-sm font-semibold rounded-lg hover:bg-[#bf9b2f] transition-colors shadow-sm"
            >
              Cek NIM
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-[#0A2463]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`text-sm font-medium transition-colors py-2 ${location.pathname === link.to
                      ? "text-[#0A2463]"
                      : "text-gray-600"
                      }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <button
                  onClick={() => {
                    setIsModalOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="mt-2 px-6 py-2.5 bg-[#D4AF37] text-white text-sm font-semibold rounded-lg text-center"
                >
                  Cek NIM
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* NIM Verification Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="font-bold text-lg text-[#0A2463]">Verifikasi Data Mahasiswa</h3>
              <button
                onClick={closeModal}
                className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                title="Tutup"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6">
              {!searchResult ? (
                <>
                  <p className="text-sm text-gray-600 mb-6">
                    Silakan masukkan NIM mahasiswa untuk melihat informasi data mahasiswa yang terdaftar.
                  </p>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="nim" className="block text-sm font-medium text-gray-700 mb-1.5">
                        NIM Mahasiswa
                      </label>
                      <input
                        type="text"
                        id="nim"
                        value={searchNim}
                        onChange={(e) => setSearchNim(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        placeholder="Contoh: 2210123456"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0A2463] focus:border-[#0A2463] outline-none transition-all"
                      />
                    </div>
                    <button
                      onClick={handleSearch}
                      disabled={isSearching || !searchNim.trim()}
                      className="w-full py-3 bg-[#0A2463] text-white font-semibold rounded-lg hover:bg-[#071a4a] transition-colors shadow-sm disabled:opacity-70 flex justify-center items-center h-[52px]"
                    >
                      {isSearching ? (
                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        "Cari Data"
                      )}
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex flex-col items-center justify-center mb-6">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <h4 className="text-center text-xl font-bold text-gray-900">Data Ditemukan</h4>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-5 space-y-4 border border-gray-100">
                    <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                      <span className="text-sm text-gray-500 font-medium whitespace-nowrap mr-4">NIM</span>
                      <span className="text-sm font-bold text-[#0A2463] text-right">{searchResult.nim}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                      <span className="text-sm text-gray-500 font-medium whitespace-nowrap mr-4">Nama</span>
                      <span className="text-sm font-semibold text-gray-900 text-right">{searchResult.nama}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                      <span className="text-sm text-gray-500 font-medium whitespace-nowrap mr-4">Program Studi</span>
                      <span className="text-sm font-semibold text-gray-900 text-right">{searchResult.programStudi}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                      <span className="text-sm text-gray-500 font-medium whitespace-nowrap mr-4">Angkatan</span>
                      <span className="text-sm font-semibold text-gray-900 text-right">{searchResult.angkatan}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500 font-medium whitespace-nowrap mr-4">Status</span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-green-100 text-green-800">
                        {searchResult.status}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSearchResult(null);
                      setSearchNim("");
                    }}
                    className="mt-6 w-full py-3 border-2 border-[#0A2463] text-[#0A2463] font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Kembali Pencarian
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}