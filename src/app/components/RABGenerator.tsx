import { useState } from "react";
import { Plus, Trash2, Download, FileText, ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import jsPDF from "jspdf";

interface BudgetItem {
  id: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

export function RABGenerator() {
  const [eventName, setEventName] = useState("");
  const [organizer, setOrganizer] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [items, setItems] = useState<BudgetItem[]>([
    { id: "1", description: "", quantity: 0, unit: "", unitPrice: 0 },
  ]);

  const addItem = () => {
    const newId = String(Date.now());
    setItems([
      ...items,
      { id: newId, description: "", quantity: 0, unit: "", unitPrice: 0 },
    ]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const updateItem = (id: string, field: keyof BudgetItem, value: any) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const calculateItemTotal = (item: BudgetItem) => {
    return item.quantity * item.unitPrice;
  };

  const calculateGrandTotal = () => {
    return items.reduce((total, item) => total + calculateItemTotal(item), 0);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    let yPos = 20;

    // Header
    doc.setFontSize(16);
    doc.text("RENCANA ANGGARAN BIAYA (RAB)", pageWidth / 2, yPos, {
      align: "center",
    });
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
    doc.text("No", 22, yPos + 5);
    doc.text("Deskripsi", 35, yPos + 5);
    doc.text("Qty", 110, yPos + 5);
    doc.text("Satuan", 125, yPos + 5);
    doc.text("Harga Satuan", 145, yPos + 5);
    doc.text("Total", 175, yPos + 5);
    yPos += 8;

    // Table Rows
    doc.setTextColor(0, 0, 0);
    items.forEach((item, index) => {
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }

      const itemTotal = calculateItemTotal(item);
      doc.text(String(index + 1), 22, yPos + 5);
      doc.text(item.description || "-", 35, yPos + 5);
      doc.text(String(item.quantity), 110, yPos + 5);
      doc.text(item.unit || "-", 125, yPos + 5);
      doc.text(formatCurrency(item.unitPrice), 145, yPos + 5);
      doc.text(formatCurrency(itemTotal), 175, yPos + 5);

      doc.rect(20, yPos, 170, 8);
      yPos += 8;
    });

    // Grand Total
    doc.setFillColor(212, 175, 55); // Gold
    doc.rect(20, yPos, 170, 8, "F");
    doc.setFontSize(10);
    doc.text("TOTAL ANGGARAN:", 22, yPos + 5);
    doc.text(formatCurrency(calculateGrandTotal()), 175, yPos + 5);
    yPos += 15;

    // Footer
    yPos += 10;
    doc.setFontSize(9);
    doc.text(`Dibuat pada: ${new Date().toLocaleDateString("id-ID")}`, 20, yPos);
    yPos += 5;
    doc.setFontSize(8);
    doc.text("Dokumen ini dibuat menggunakan Generator RAB HIMA", 20, yPos);

    // Save
    const fileName = `RAB_${eventName.replace(/\s+/g, "_")}_${Date.now()}.pdf`;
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
            Generator RAB
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Buat Rencana Anggaran Biaya (RAB) untuk kegiatan HIMA secara otomatis.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
          {/* Event Information */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-[#0A2463] mb-4 flex items-center gap-2">
              <FileText size={24} />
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

          {/* Budget Items */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-[#0A2463]">Rincian Anggaran</h2>
              <button
                onClick={addItem}
                className="px-4 py-2 bg-[#0A2463] hover:bg-[#081b4d] text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
              >
                <Plus size={18} />
                Tambah Item
              </button>
            </div>

            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-gray-700">Item #{index + 1}</h3>
                    {items.length > 1 && (
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:text-red-700 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                  <div className="grid md:grid-cols-5 gap-3">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-gray-600 mb-1">
                        Deskripsi
                      </label>
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) =>
                          updateItem(item.id, "description", e.target.value)
                        }
                        placeholder="Nama barang/jasa"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A2463] focus:border-transparent outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">
                        Jumlah
                      </label>
                      <input
                        type="number"
                        value={item.quantity || ""}
                        onChange={(e) =>
                          updateItem(item.id, "quantity", Number(e.target.value))
                        }
                        placeholder="0"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A2463] focus:border-transparent outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">
                        Satuan
                      </label>
                      <input
                        type="text"
                        value={item.unit}
                        onChange={(e) => updateItem(item.id, "unit", e.target.value)}
                        placeholder="pcs, box, dll"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A2463] focus:border-transparent outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">
                        Harga Satuan (Rp)
                      </label>
                      <input
                        type="number"
                        value={item.unitPrice || ""}
                        onChange={(e) =>
                          updateItem(item.id, "unitPrice", Number(e.target.value))
                        }
                        placeholder="0"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A2463] focus:border-transparent outline-none text-sm"
                      />
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-semibold text-gray-600">
                        Subtotal:
                      </span>
                      <span className="text-lg font-bold text-[#0A2463]">
                        {formatCurrency(calculateItemTotal(item))}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Total Summary */}
          <div className="bg-gradient-to-r from-[#0A2463] to-[#1e3a8a] rounded-xl p-6 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-white/80 text-sm mb-1">Total Anggaran</p>
                <p className="text-white text-3xl font-bold">
                  {formatCurrency(calculateGrandTotal())}
                </p>
              </div>
              <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center">
                <FileText size={32} className="text-white" />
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
            Generate dan Unduh RAB (PDF)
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