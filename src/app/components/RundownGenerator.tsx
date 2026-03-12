import { useState } from "react";
import { Plus, Trash2, Download, Clock, ArrowLeft, FileSpreadsheet } from "lucide-react";
import { Link } from "react-router";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

interface RundownItem {
  id: string;
  startTime: string;
  endTime: string;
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
    { id: "1", startTime: "", endTime: "", activity: "", pic: "", notes: "" },
  ]);

  const addItem = () => {
    const newId = String(Date.now());
    setItems([...items, { id: newId, startTime: "", endTime: "", activity: "", pic: "", notes: "" }]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const updateItem = (id: string, field: keyof RundownItem, value: string) => {
    setItems((prevItems) => {
      const newItems = prevItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      );

      // Sort items based on startTime automatically
      return newItems.sort((a, b) => {
        if (!a.startTime) return 1;
        if (!b.startTime) return -1;
        return a.startTime.localeCompare(b.startTime);
      });
    });
  };

  const generateExcel = async () => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Rundown");

    // Columns configuration
    worksheet.columns = [
      { header: "No", key: "no", width: 6 },
      { header: "Waktu", key: "waktu", width: 17 },
      { header: "Kegiatan / Agenda", key: "kegiatan", width: 35 },
      { header: "Penanggung Jawab / PIC", key: "pic", width: 25 },
      { header: "Tempat", key: "tempat", width: 20 },
      { header: "Keterangan Opsional", key: "keterangan", width: 35 },
    ];

    // Style Header Row (Row 1)
    const headerRow = worksheet.getRow(1);
    headerRow.eachCell((cell) => {
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF8EAADB" }, // Blue background as template
      };
      cell.font = { bold: true, name: "Times New Roman", size: 12 };
      cell.alignment = { vertical: "middle", horizontal: "center" };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });
    headerRow.height = 25;

    // Date Format
    let dateStr = "";
    if (date) {
      const dateObj = new Date(date);
      dateStr = dateObj.toLocaleDateString("id-ID", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    }

    // Date Row (Row 2)
    // Merging A2 to F2 to center it across the whole table
    const dateRow = worksheet.addRow([dateStr, "", "", "", "", ""]);
    worksheet.mergeCells("A2:F2");
    
    dateRow.eachCell({ includeEmpty: true }, (cell, colNumber) => {
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFC6E0B4" }, // Light green
      };
      cell.font = { bold: true, name: "Times New Roman", size: 12 };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
      cell.alignment = { vertical: "middle", horizontal: "center" };
    });

    // Items
    items.forEach((item, index) => {
      const timeDisplay = item.startTime && item.endTime ? `${item.startTime} - ${item.endTime}` : (item.startTime || item.endTime || "");

      const row = worksheet.addRow({
        no: `${index + 1}.`,
        waktu: timeDisplay,
        kegiatan: item.activity || "",
        pic: item.pic || "",
        tempat: location || "",
        keterangan: item.notes || "",
      });

      row.eachCell((cell, colNumber) => {
        cell.font = { name: "Times New Roman", size: 12 };
        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };
        // Alignment
        if (colNumber === 1 || colNumber === 2 || colNumber === 4) {
          cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
        } else {
          cell.alignment = { vertical: "middle", horizontal: "left", wrapText: true };
        }
      });
    });

    // Generate blob and open preview
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    const blobUrl = URL.createObjectURL(blob);
    window.open(blobUrl, "_blank");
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
                        Waktu Mulai - Selesai
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="time"
                          value={item.startTime}
                          onChange={(e) => updateItem(item.id, "startTime", e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A2463] focus:border-transparent outline-none text-sm"
                        />
                        <span className="text-gray-500 font-bold">-</span>
                        <input
                          type="time"
                          value={item.endTime}
                          onChange={(e) => updateItem(item.id, "endTime", e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A2463] focus:border-transparent outline-none text-sm"
                        />
                      </div>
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
            onClick={generateExcel}
            disabled={!eventName || !organizer || !date || !location}
            className="w-full px-6 py-4 bg-[#217346] hover:bg-[#1e6b3f] text-white font-bold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg"
          >
            <FileSpreadsheet size={24} />
            Generate Excel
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