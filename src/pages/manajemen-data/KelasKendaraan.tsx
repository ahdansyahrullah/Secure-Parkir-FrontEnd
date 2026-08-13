import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Search,
  Printer,
  Download,
  Plus,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";


type JenisKendaraan =
  | "MOTOR"
  | "MOBIL"
  | "VALET"
  | "MOTOR INAP"
  | "MOBIL INAP";


type DataKendaraan = {
  id: number;
  kodeTransaksi: string;
  tanggalMasuk: string;
  jenisKendaraan: JenisKendaraan;
  nomorKendaraan: string;
};


const kodeJenisKendaraan: Record<
  JenisKendaraan,
  string
> = {
  MOTOR: "MTR",
  MOBIL: "MBL",
  VALET: "VLT",
  "MOTOR INAP": "MIN",
  "MOBIL INAP": "MBI",
};


const isJenisKendaraan = (
  value: string,
): value is JenisKendaraan => {
  return Object.prototype.hasOwnProperty.call(
    kodeJenisKendaraan,
    value,
  );
};


const getTanggalHariIni = (): string => {
  const sekarang = new Date();

  const tahun = sekarang.getFullYear();
  const bulan = String(
    sekarang.getMonth() + 1,
  ).padStart(2, "0");
  const tanggal = String(
    sekarang.getDate(),
  ).padStart(2, "0");

  return `${tahun}-${bulan}-${tanggal}`;
};


const generateKodeTransaksi = (
  jenisKendaraan: JenisKendaraan,
  tanggalMasuk: string,
): string => {
  const [tahun, bulan, tanggal] =
    tanggalMasuk.split("-");

  const formatTanggal = `${tahun.slice(-2)}${bulan}${tanggal}`;

  const kodeJenis =
    kodeJenisKendaraan[jenisKendaraan];

  const kodeAcak = `${Date.now().toString(36)}${Math.random()
    .toString(36)
    .slice(2, 6)}`
    .slice(-6)
    .toUpperCase();

  return `PKR-PPS-${formatTanggal}-${kodeJenis}-${kodeAcak}`;
};


const initialData: DataKendaraan[] = [
  {
    id: 1,
    kodeTransaksi: "PKR-PPS-250609-MTR-00001",
    tanggalMasuk: "2025-06-09",
    jenisKendaraan: "MOTOR",
    nomorKendaraan: "B 1234 ABC",
  },
];


export default function KelasKendaraan() {
  const [data, setData] =
    useState<DataKendaraan[]>(initialData);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] =
    useState(1);

  const dataPerPage = 5;


  const filteredData = useMemo(() => {
    const keyword = search
      .trim()
      .toLowerCase();

    if (!keyword) {
      return data;
    }

    return data.filter((item) =>
      [
        item.kodeTransaksi,
        item.tanggalMasuk,
        item.jenisKendaraan,
        item.nomorKendaraan,
      ].some((value) =>
        value
          .toLowerCase()
          .includes(keyword),
      ),
    );
  }, [data, search]);


  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredData.length / dataPerPage,
    ),
  );


  const paginatedData = useMemo(() => {
    const startIndex =
      (currentPage - 1) * dataPerPage;

    return filteredData.slice(
      startIndex,
      startIndex + dataPerPage,
    );
  }, [
    currentPage,
    filteredData,
  ]);


  useEffect(() => {
    setCurrentPage(1);
  }, [search]);


  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);


  const handleTambahData = () => {
    const jenisInput = window
      .prompt(
        "Masukkan jenis kendaraan:\nMOTOR, MOBIL, VALET, MOTOR INAP, atau MOBIL INAP",
      )
      ?.trim()
      .toUpperCase();

    if (!jenisInput) {
      return;
    }

    if (!isJenisKendaraan(jenisInput)) {
      window.alert(
        "Jenis kendaraan tidak valid.",
      );

      return;
    }

    const nomorKendaraan = window
      .prompt(
        "Masukkan nomor kendaraan:",
      )
      ?.trim()
      .toUpperCase();

    if (!nomorKendaraan) {
      return;
    }

    const tanggalMasuk =
      getTanggalHariIni();

    const dataBaru: DataKendaraan = {
      id: Date.now(),
      kodeTransaksi:
        generateKodeTransaksi(
          jenisInput,
          tanggalMasuk,
        ),
      tanggalMasuk,
      jenisKendaraan: jenisInput,
      nomorKendaraan,
    };

    setData((previousData) => [
      dataBaru,
      ...previousData,
    ]);
  };


  const handleEdit = (
    item: DataKendaraan,
  ) => {
    const jenisInput = window
      .prompt(
        "Edit jenis kendaraan:",
        item.jenisKendaraan,
      )
      ?.trim()
      .toUpperCase();

    if (!jenisInput) {
      return;
    }

    if (!isJenisKendaraan(jenisInput)) {
      window.alert(
        "Jenis kendaraan tidak valid.",
      );

      return;
    }

    const nomorKendaraan = window
      .prompt(
        "Edit nomor kendaraan:",
        item.nomorKendaraan,
      )
      ?.trim()
      .toUpperCase();

    if (!nomorKendaraan) {
      return;
    }

    setData((previousData) =>
      previousData.map((dataItem) =>
        dataItem.id === item.id
          ? {
              ...dataItem,
              jenisKendaraan:
                jenisInput,
              nomorKendaraan,
            }
          : dataItem,
      ),
    );
  };


  const handleDelete = (
    id: number,
  ) => {
    const confirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus data ini?",
    );

    if (!confirmed) {
      return;
    }

    setData((previousData) =>
      previousData.filter(
        (item) => item.id !== id,
      ),
    );
  };


  const handlePrint = () => {
    window.print();
  };


  const handleExport = () => {
    const headers = [
      "No",
      "Kode Transaksi",
      "Tanggal Masuk",
      "Jenis Kendaraan",
      "Nomor Kendaraan",
    ];

    const rows = filteredData.map(
      (item, index) => [
        index + 1,
        item.kodeTransaksi,
        item.tanggalMasuk,
        item.jenisKendaraan,
        item.nomorKendaraan,
      ],
    );

    const escapeCsvValue = (
      value: string | number,
    ): string => {
      const text = String(value).replace(
        /"/g,
        '""',
      );

      return `"${text}"`;
    };

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map(escapeCsvValue)
          .join(","),
      )
      .join("\n");

    const blob = new Blob(
      [`\uFEFF${csvContent}`],
      {
        type: "text/csv;charset=utf-8;",
      },
    );

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;
    link.download =
      "data-kelas-kendaraan.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };


  const startNumber =
    (currentPage - 1) * dataPerPage;


  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <Navbar />

      <main className="ml-64 p-8">
        <p className="text-sm text-[#98A2B3]">
          Manajemen › Kelas Kendaraan
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Kelas Kendaraan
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
          {/* Header */}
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
              Kelas Kendaraan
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
                onClick={handleTambahData}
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
                <Plus size={16} />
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
                  setSearch(
                    event.target.value,
                  )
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
            <table className="w-full min-w-[900px]">
              <thead className="bg-[#F9FAFB]">
                <tr>
                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    No
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Kode Transaksi
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Tanggal Masuk
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Jenis Kendaraan
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Nomor Kendaraan
                  </th>

                  <th className="px-4 py-4 text-center text-xs font-medium text-[#667085]">
                    Opsi
                  </th>
                </tr>
              </thead>

              <tbody>
                {paginatedData.length > 0 ? (
                  paginatedData.map(
                    (item, index) => (
                      <tr
                        key={item.id}
                        className="
                          border-b
                          border-[#F2F4F7]
                          transition
                          last:border-b-0
                          hover:bg-[#F9FAFB]
                        "
                      >
                        <td className="px-4 py-5 text-sm text-[#98A2B3]">
                          {startNumber +
                            index +
                            1}
                        </td>

                        <td className="px-4 py-5 text-sm font-medium text-[#344054]">
                          {
                            item.kodeTransaksi
                          }
                        </td>

                        <td className="px-4 py-5 text-sm text-[#344054]">
                          {
                            item.tanggalMasuk
                          }
                        </td>

                        <td className="px-4 py-5 text-sm text-[#344054]">
                          {
                            item.jenisKendaraan
                          }
                        </td>

                        <td className="px-4 py-5 text-sm text-[#344054]">
                          {
                            item.nomorKendaraan
                          }
                        </td>

                        <td className="px-4 py-5">
                          <div className="flex items-center justify-center gap-4">
                            <button
                              type="button"
                              title="Edit data"
                              onClick={() =>
                                handleEdit(
                                  item,
                                )
                              }
                              className="
                                text-[#0EA5E9]
                                transition
                                hover:text-[#0284C7]
                              "
                            >
                              <Pencil
                                size={
                                  17
                                }
                              />
                            </button>

                            <button
                              type="button"
                              title="Hapus data"
                              onClick={() =>
                                handleDelete(
                                  item.id,
                                )
                              }
                              className="
                                text-[#F04438]
                                transition
                                hover:text-[#D92D20]
                              "
                            >
                              <Trash2
                                size={
                                  17
                                }
                              />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ),
                  )
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="
                        px-4
                        py-12
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Data kendaraan tidak
                      ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div
            className="
              flex
              items-center
              justify-between
              border-t
              border-[#F2F4F7]
              px-5
              py-4
            "
          >
            <p className="text-sm text-[#98A2B3]">
              Halaman {currentPage} dari{" "}
              {totalPages}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage(
                    (previous) =>
                      previous - 1,
                  )
                }
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-lg
                  border
                  border-[#EAECF0]
                  text-[#98A2B3]
                  transition
                  hover:bg-[#F9FAFB]
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                <ChevronLeft size={16} />
              </button>

              <div
                className="
                  flex
                  h-9
                  min-w-9
                  items-center
                  justify-center
                  rounded-lg
                  bg-[#0EA5E9]
                  px-3
                  text-sm
                  font-medium
                  text-white
                "
              >
                {currentPage}
              </div>

              <button
                type="button"
                disabled={
                  currentPage === totalPages
                }
                onClick={() =>
                  setCurrentPage(
                    (previous) =>
                      previous + 1,
                  )
                }
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-lg
                  border
                  border-[#EAECF0]
                  text-[#98A2B3]
                  transition
                  hover:bg-[#F9FAFB]
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}