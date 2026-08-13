import { useMemo, useState } from "react";
import {
  Search,
  Printer,
  Download,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

type TarifKendaraanData = {
  id: number;
  lokasi: string;
  sistemPembayaran: string;
  namaKendaraan: string;
  kapasitas: number;
  tarifAwal: number;
  tarifPerJam: number;
  grace: number;
  denda: number;
};

const initialData: TarifKendaraanData[] = [
  {
    id: 1,
    lokasi: "Putra Perwira Sejati",
    sistemPembayaran: "PASCA_BAYAR",
    namaKendaraan: "MOBIL",
    kapasitas: 2000,
    tarifAwal: 100,
    tarifPerJam: 23,
    grace: 50000,
    denda: -1,
  },
  {
    id: 2,
    lokasi: "Putra Perwira Sejati",
    sistemPembayaran: "PASCA_BAYAR",
    namaKendaraan: "MOTOR",
    kapasitas: 2000,
    tarifAwal: 100,
    tarifPerJam: 23,
    grace: 25000,
    denda: -1,
  },
  {
    id: 3,
    lokasi: "Putra Perwira Sejati",
    sistemPembayaran: "PASCA_BAYAR",
    namaKendaraan: "VALET",
    kapasitas: 2000,
    tarifAwal: 100,
    tarifPerJam: 23,
    grace: 25000,
    denda: -1,
  },
  {
    id: 4,
    lokasi: "Putra Perwira Sejati",
    sistemPembayaran: "PASCA_BAYAR",
    namaKendaraan: "MOTOR INAP",
    kapasitas: 2000,
    tarifAwal: 0,
    tarifPerJam: 23,
    grace: 10000,
    denda: -1,
  },
  {
    id: 5,
    lokasi: "Putra Perwira Sejati",
    sistemPembayaran: "PASCA_BAYAR",
    namaKendaraan: "MOBIL INAP",
    kapasitas: 2000,
    tarifAwal: 0,
    tarifPerJam: 23,
    grace: 20000,
    denda: -1,
  },
];

export default function TarifKendaraan() {
  const [search, setSearch] = useState("");
  const [data, setData] =
    useState<TarifKendaraanData[]>(initialData);

  const filteredData = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) {
      return data;
    }

    return data.filter((item) =>
      [
        item.lokasi,
        item.sistemPembayaran,
        item.namaKendaraan,
        item.kapasitas,
        item.tarifAwal,
        item.tarifPerJam,
        item.grace,
        item.denda,
      ].some((value) =>
        String(value).toLowerCase().includes(keyword),
      ),
    );
  }, [data, search]);

  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus data tarif ini?",
    );

    if (!confirmed) return;

    setData((previousData) =>
      previousData.filter((item) => item.id !== id),
    );
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExport = () => {
    const headers = [
      "No",
      "Lokasi",
      "Sistem Pembayaran",
      "Nama Kendaraan",
      "Kapasitas",
      "Tarif Awal",
      "Tarif/Jam",
      "Grace",
      "Denda",
    ];

    const rows = filteredData.map((item, index) => [
      index + 1,
      item.lokasi,
      item.sistemPembayaran,
      item.namaKendaraan,
      item.kapasitas,
      item.tarifAwal,
      item.tarifPerJam,
      item.grace,
      item.denda,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "data-tarif-kendaraan.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <Navbar />

      <main className="ml-64 p-8">
        {/* Breadcrumb */}
        <p className="text-sm text-[#98A2B3]">
          Manajemen › Tarif Kendaraan
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Data Tarif Kendaraan
        </h1>

        <section
          className="
            mt-6
            overflow-hidden
            rounded-2xl
            border
            border-[#EAECF0]
            bg-white
            shadow-[0_1px_2px_rgba(16,24,40,0.04)]
          "
        >
          {/* Header tabel */}
          <div
            className="
              flex
              items-center
              justify-between
              border-b
              border-[#F2F4F7]
              px-5
              py-5
            "
          >
            <h2 className="font-semibold text-[#101828]">
              Data Tarif Kendaraan
            </h2>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="
                  flex
                  items-center
                  gap-2
                  rounded-lg
                  border
                  border-[#D0D5DD]
                  bg-white
                  px-4
                  py-2
                  text-sm
                  text-[#344054]
                  transition
                  hover:bg-[#F9FAFB]
                "
              >
                <Printer size={16} />
                Cetak
              </button>

              <button
                type="button"
                onClick={handleExport}
                className="
                  flex
                  items-center
                  gap-2
                  rounded-lg
                  border
                  border-[#D0D5DD]
                  bg-white
                  px-4
                  py-2
                  text-sm
                  text-[#344054]
                  transition
                  hover:bg-[#F9FAFB]
                "
              >
                <Download size={16} />
                Excel
              </button>

              <button
                type="button"
                className="
                  flex
                  items-center
                  gap-2
                  rounded-lg
                  bg-[#0EA5E9]
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-white
                  transition
                  hover:bg-[#0284C7]
                "
              >
                <Plus size={17} />
                Tambah Data
              </button>
            </div>
          </div>

          {/* Pencarian */}
          <div
            className="
              flex
              items-center
              justify-between
              px-5
              py-4
            "
          >
            <div className="relative w-48">
              <Search
                size={16}
                className="
                  absolute
                  left-3
                  top-1/2
                  -translate-y-1/2
                  text-[#98A2B3]
                "
              />

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Cari data..."
                className="
                  w-full
                  rounded-lg
                  border
                  border-[#D0D5DD]
                  py-2
                  pl-9
                  pr-3
                  text-sm
                  text-[#344054]
                  outline-none
                  transition
                  placeholder:text-[#98A2B3]
                  focus:border-[#0EA5E9]
                  focus:ring-2
                  focus:ring-[#0EA5E9]/10
                "
              />
            </div>

            <p className="text-sm text-[#98A2B3]">
              {filteredData.length} data
            </p>
          </div>

          {/* Tabel */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px]">
              <thead className="bg-[#F9FAFB]">
                <tr className="text-left">
                  <th className="px-4 py-4 text-xs font-medium text-[#667085]">
                    No
                  </th>

                  <th className="px-4 py-4 text-xs font-medium text-[#667085]">
                    Lokasi
                  </th>

                  <th className="px-4 py-4 text-xs font-medium text-[#667085]">
                    Sistem Pembayaran
                  </th>

                  <th className="px-4 py-4 text-xs font-medium text-[#667085]">
                    Nama Kendaraan
                  </th>

                  <th className="px-4 py-4 text-xs font-medium text-[#667085]">
                    Kapasitas
                  </th>

                  <th className="px-4 py-4 text-xs font-medium text-[#667085]">
                    Tarif Awal
                  </th>

                  <th className="px-4 py-4 text-xs font-medium text-[#667085]">
                    Tarif/Jam
                  </th>

                  <th className="px-4 py-4 text-xs font-medium text-[#667085]">
                    Grace
                  </th>

                  <th className="px-4 py-4 text-xs font-medium text-[#667085]">
                    Denda
                  </th>

                  <th className="px-4 py-4 text-center text-xs font-medium text-[#667085]">
                    Opsi
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredData.length > 0 ? (
                  filteredData.map((item, index) => (
                    <tr
                      key={item.id}
                      className="
                        border-b
                        border-[#F2F4F7]
                        transition-colors
                        last:border-b-0
                        hover:bg-[#F9FAFB]
                      "
                    >
                      <td className="px-4 py-5 text-sm text-[#98A2B3]">
                        {index + 1}
                      </td>

                      <td className="px-4 py-5 text-sm text-[#344054]">
                        {item.lokasi}
                      </td>

                      <td className="px-4 py-5 text-sm text-[#344054]">
                        {item.sistemPembayaran}
                      </td>

                      <td className="px-4 py-5 text-sm text-[#344054]">
                        {item.namaKendaraan}
                      </td>

                      <td className="px-4 py-5 text-sm text-[#344054]">
                        {item.kapasitas}
                      </td>

                      <td className="px-4 py-5 text-sm text-[#344054]">
                        {item.tarifAwal}
                      </td>

                      <td className="px-4 py-5 text-sm text-[#344054]">
                        {item.tarifPerJam}
                      </td>

                      <td className="px-4 py-5 text-sm text-[#344054]">
                        {item.grace}
                      </td>

                      <td className="px-4 py-5 text-sm text-[#344054]">
                        {item.denda}
                      </td>

                      <td className="px-4 py-5">
                        <div className="flex items-center justify-center gap-4">
                          <button
                            type="button"
                            title="Edit data"
                            className="
                              text-[#0EA5E9]
                              transition
                              hover:text-[#0284C7]
                            "
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            type="button"
                            title="Hapus data"
                            onClick={() =>
                              handleDelete(item.id)
                            }
                            className="
                              text-[#F04438]
                              transition
                              hover:text-[#D92D20]
                            "
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={10}
                      className="
                        px-4
                        py-12
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Data tarif kendaraan tidak ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}