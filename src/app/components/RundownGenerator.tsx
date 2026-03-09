import { useState } from "react";
import { Plus, Trash2, Download, Clock, ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import jsPDF from "jspdf";

interface RundownItem {
  id: string;
  time: string;
  activity: string;
  pic: string;
  notes: string;
}

export function RundownGenerator() {
  const [eventName, setEventName] = useState("");
  const [organizer, setOrganizer] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [items, setItems] = useState<RundownItem[]>([
    { id: "1", time: "", activity: "", pic: "", notes: "" },
  ]);

  const addItem = () => {
    const newId = String(Date.now());
    setItems([...items, { id: newId, time: "", activity: "", pic: "", notes: "" }]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const updateItem = (id: string, field: keyof RundownItem, value: string) => {
    setItems(
      items.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    let yPos = 20;

    // Header
    doc.setFontSize(16);
    doc.text("RUNDOWN ACARA", pageWidth / 2, yPos, { align: "center" });
    yPos += 10;

    doc.setFontSize(10);
    doc.text("Himpunan Mahasiswa Ekonomi", pageWidth / 2, yPos, {
      align: "center",
    });
    yPos += 15;

    // Event Details
    doc.setFontSize(11);
    doc.text(`Nama Kegiatan: ${eventName || "-"}`, 20, yPos);
    yPos += 7;
    doc.text(`Penyelenggara: ${organizer || "-"}`, 20, yPos);
    yPos += 7;
    doc.text(`Tanggal: ${date || "-"}`, 20, yPos);
    yPos += 7;
    doc.text(`Lokasi: ${location || "-"}`, 20, yPos);
    yPos += 12;

    // Table Header
    doc.setFillColor(10, 36, 99); // Navy blue
    doc.rect(20, yPos, 170, 8, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9);
    doc.text("Waktu", 22, yPos + 5);
    doc.text("Kegiatan", 50, yPos + 5);
    doc.text("PIC", 110, yPos + 5);
    doc.text("Keterangan", 140, yPos + 5);
    yPos += 8;

    // Table Rows
    doc.setTextColor(0, 0, 0);
    items.forEach((item) => {
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }

      const activityLines = doc.splitTextToSize(item.activity || "-", 50);
      const notesLines = doc.splitTextToSize(item.notes || "-", 40);
      const maxLines = Math.max(activityLines.length, notesLines.length, 1);
      const rowHeight = maxLines * 5 + 3;

      doc.text(item.time || "-", 22, yPos + 5);
      doc.text(activityLines, 50, yPos + 5);
      doc.text(item.pic || "-", 110, yPos + 5);
      doc.text(notesLines, 140, yPos + 5);

      doc.rect(20, yPos, 170, rowHeight);
      yPos += rowHeight;
    });

    // Footer
    yPos += 10;
    doc.setFontSize(9);
    doc.text(`Dibuat pada: ${new Date().toLocaleDateString("id-ID")}`, 20, yPos);
    yPos += 5;
    doc.setFontSize(8);
    doc.text("Dokumen ini dibuat menggunakan Generator Rundown HIMA", 20, yPos);

    // Signature section
    if (yPos < 240) {
      yPos = 240;
    } else {
      doc.addPage();
      yPos = 20;
    }

    const signatureY = yPos + 10;
    doc.setFontSize(10);
    
    // Left signature
    doc.text("Ketua Pelaksana,", 30, signatureY);
    doc.line(25, signatureY + 25, 80, signatureY + 25);
    doc.text("(__________________)", 35, signatureY + 30);

    // Right signature
    doc.text("Mengetahui,", 130, signatureY);
    doc.line(120, signatureY + 25, 175, signatureY + 25);
    doc.text("(__________________)", 130, signatureY + 30);

    // Save
    const fileName = `Rundown_${eventName.replace(/\s+/g, "_")}_${Date.now()}.pdf`;
    doc.save(fileName);
  };

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
        {/* Back Button */}
        <Link
          to="/kalender"
          className="inline-flex items-center gap-2 text-[#0A2463] hover:text-[#081b4d] font-semibold mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Kembali ke Kalender & Utilitas
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-sm font-semibold mb-4">
            Generator Dokumen
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0A2463] mb-4">
            Generator Rundown
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Buat rundown acara kegiatan HIMA secara otomatis dan terstruktur.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
          {/* Event Information */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-[#0A2463] mb-4 flex items-center gap-2">
              <Clock size={24} />
              Informasi Kegiatan
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nama Kegiatan *
                </label>
                <input
                  type="text"
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  placeholder="Contoh: Workshop Digital Marketing"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A2463] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Penyelenggara *
                </label>
                <input
                  type="text"
                  value={organizer}
                  onChange={(e) => setOrganizer(e.target.value)}
                  placeholder="Contoh: HIMA Ekonomi"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A2463] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tanggal Kegiatan *
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A2463] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Lokasi Kegiatan *
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Contoh: Auditorium Lt. 3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A2463] focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>

          {/* Rundown Items */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-[#0A2463]">
                Susunan Acara
              </h2>
              <button
                onClick={addItem}
                className="px-4 py-2 bg-[#0A2463] hover:bg-[#081b4d] text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
              >
                <Plus size={18} />
                Tambah Agenda
              </button>
            </div>

            <div className="space-y-4">
              {items.map((item, index) => (
                <div
                  key={item.id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-[#0A2463] transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                      <span className="w-8 h-8 bg-[#0A2463] text-white rounded-full flex items-center justify-center text-sm">
                        {index + 1}
                      </span>
                      Agenda #{index + 1}
                    </h3>
                    {items.length > 1 && (
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:text-red-700 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">
                        Waktu
                      </label>
                      <input
                        type="time"
                        value={item.time}
                        onChange={(e) => updateItem(item.id, "time", e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A2463] focus:border-transparent outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">
                        Penanggung Jawab (PIC)
                      </label>
                      <input
                        type="text"
                        value={item.pic}
                        onChange={(e) => updateItem(item.id, "pic", e.target.value)}
                        placeholder="Nama PIC"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A2463] focus:border-transparent outline-none text-sm"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-gray-600 mb-1">
                        Kegiatan
                      </label>
                      <input
                        type="text"
                        value={item.activity}
                        onChange={(e) =>
                          updateItem(item.id, "activity", e.target.value)
                        }
                        placeholder="Deskripsi kegiatan"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A2463] focus:border-transparent outline-none text-sm"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-gray-600 mb-1">
                        Keterangan
                      </label>
                      <textarea
                        value={item.notes}
                        onChange={(e) => updateItem(item.id, "notes", e.target.value)}
                        placeholder="Catatan tambahan (opsional)"
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A2463] focus:border-transparent outline-none text-sm resize-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="bg-gradient-to-r from-[#0A2463] to-[#1e3a8a] rounded-xl p-6 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-white/80 text-sm mb-1">Total Agenda</p>
                <p className="text-white text-3xl font-bold">{items.length} Item</p>
              </div>
              <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center">
                <Clock size={32} className="text-white" />
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={generatePDF}
            disabled={!eventName || !organizer || !date || !location}
            className="w-full px-6 py-4 bg-[#D4AF37] hover:bg-[#c49d2e] text-white font-bold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg"
          >
            <Download size={24} />
            Generate dan Unduh Rundown (PDF)
          </button>
          {(!eventName || !organizer || !date || !location) && (
            <p className="text-sm text-gray-500 text-center mt-3">
              * Mohon lengkapi semua informasi kegiatan terlebih dahulu
            </p>
          )}
        </div>
      </div>
    </div>
  );
}