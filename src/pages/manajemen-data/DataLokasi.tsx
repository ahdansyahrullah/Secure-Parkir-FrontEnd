import {
  type FormEvent,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  Download,
  Pencil,
  Plus,
  Printer,
  Search,
  Trash2,
  X,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

type StatusLokasi = "Aktif" | "Nonaktif";

type LokasiData = {
  id: number;
  idLokasi: string;
  namaLokasi: string;
  alamat: string;
  status: StatusLokasi;
};

type LokasiForm = {
  namaLokasi: string;
  alamat: string;
  status: StatusLokasi;
};

const initialData: LokasiData[] = [
  {
    id: 1,
    idLokasi: "LOC-PPS-0001",
    namaLokasi: "Rumah Sakit A",
    alamat: "Jakarta",
    status: "Aktif",
  },
];

const initialForm: LokasiForm = {
  namaLokasi: "",
  alamat: "",
  status: "Aktif",
};

/**
 * Mengambil nomor terakhir dari kode lokasi.
 * LOC-PPS-0001 menjadi 1.
 */
const getNomorKodeLokasi = (kode: string): number => {
  const bagianKode = kode.split("-");
  const nomorTerakhir = bagianKode[bagianKode.length - 1];

  const nomor = Number(nomorTerakhir);

  return Number.isNaN(nomor) ? 0 : nomor;
};

/**
 * Membuat kode lokasi otomatis.
 * Contoh: LOC-PPS-0002.
 */
const generateKodeLokasi = (
  dataLokasi: LokasiData[],
): string => {
  const nomorTerbesar =
    dataLokasi.length > 0
      ? Math.max(
          ...dataLokasi.map((item) =>
            getNomorKodeLokasi(item.idLokasi),
          ),
        )
      : 0;

  const nomorBerikutnya = String(
    nomorTerbesar + 1,
  ).padStart(4, "0");

  return `LOC-PPS-${nomorBerikutnya}`;
};

export default function DataLokasi() {
  const [data, setData] =
    useState<LokasiData[]>(initialData);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [editingData, setEditingData] =
    useState<LokasiData | null>(null);

  const [form, setForm] =
    useState<LokasiForm>(initialForm);

  const dataPerPage = 5;

  const filteredData = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) {
      return data;
    }

    return data.filter((item) =>
      [
        item.idLokasi,
        item.namaLokasi,
        item.alamat,
        item.status,
      ].some((value) =>
        value.toLowerCase().includes(keyword),
      ),
    );
  }, [data, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredData.length / dataPerPage),
  );

  const paginatedData = useMemo(() => {
    const startIndex =
      (currentPage - 1) * dataPerPage;

    return filteredData.slice(
      startIndex,
      startIndex + dataPerPage,
    );
  }, [currentPage, filteredData]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const handleOpenAddModal = () => {
    setEditingData(null);
    setForm(initialForm);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (
    item: LokasiData,
  ) => {
    setEditingData(item);

    setForm({
      namaLokasi: item.namaLokasi,
      alamat: item.alamat,
      status: item.status,
    });

    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingData(null);
    setForm(initialForm);
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const namaLokasi = form.namaLokasi.trim();
    const alamat = form.alamat.trim();

    if (!namaLokasi) {
      window.alert("Nama lokasi harus diisi.");
      return;
    }

    if (!alamat) {
      window.alert("Alamat lokasi harus diisi.");
      return;
    }

    const namaSudahDigunakan = data.some(
      (item) =>
        item.namaLokasi.toLowerCase() ===
          namaLokasi.toLowerCase() &&
        item.id !== editingData?.id,
    );

    if (namaSudahDigunakan) {
      window.alert(
        "Nama lokasi tersebut sudah tersedia.",
      );

      return;
    }

    if (editingData) {
      setData((previousData) =>
        previousData.map((item) =>
          item.id === editingData.id
            ? {
                ...item,
                namaLokasi,
                alamat,
                status: form.status,
              }
            : item,
        ),
      );
    } else {
      const dataBaru: LokasiData = {
        id: Date.now(),
        idLokasi: generateKodeLokasi(data),
        namaLokasi,
        alamat,
        status: form.status,
      };

      setData((previousData) => [
        ...previousData,
        dataBaru,
      ]);
    }

    handleCloseModal();
  };

  const handleDelete = (id: number) => {
    const selectedData = data.find(
      (item) => item.id === id,
    );

    const confirmed = window.confirm(
      `Hapus lokasi "${
        selectedData?.namaLokasi ?? ""
      }"?`,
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
      "ID Lokasi",
      "Nama Lokasi",
      "Alamat",
      "Status",
    ];

    const rows = filteredData.map(
      (item, index) => [
        index + 1,
        item.idLokasi,
        item.namaLokasi,
        item.alamat,
        item.status,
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
        row.map(escapeCsvValue).join(","),
      )
      .join("\n");

    const blob = new Blob(
      [`\uFEFF${csvContent}`],
      {
        type: "text/csv;charset=utf-8;",
      },
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "data-lokasi.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const startNumber =
    (currentPage - 1) * dataPerPage;

  const previewKode = editingData
    ? editingData.idLokasi
    : generateKodeLokasi(data);

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <Navbar />

      <main className="ml-64 p-8">
        <p className="text-sm text-[#98A2B3]">
          Manajemen › Data Lokasi
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Daftar Lokasi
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
              flex-wrap
              items-center
              justify-between
              gap-3
              border-b
              border-[#F2F4F7]
              px-5
              py-5
            "
          >
            <h2 className="font-semibold text-[#101828]">
              Daftar Lokasi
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
                onClick={handleOpenAddModal}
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
              gap-4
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
            <table className="w-full min-w-[850px]">
              <thead className="bg-[#F9FAFB]">
                <tr>
                  <th className="w-16 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    No
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    ID Lokasi
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Nama Lokasi
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Alamat
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Status
                  </th>

                  <th className="w-28 px-4 py-4 text-center text-xs font-medium text-[#667085]">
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
                          {startNumber + index + 1}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm font-medium text-[#344054]">
                          {item.idLokasi}
                        </td>

                        <td className="px-4 py-5 text-sm text-[#344054]">
                          {item.namaLokasi}
                        </td>

                        <td className="px-4 py-5 text-sm text-[#344054]">
                          {item.alamat}
                        </td>

                        <td className="px-4 py-5">
                          <span
                            className={`
                              inline-flex
                              rounded-full
                              px-2.5
                              py-1
                              text-xs
                              font-medium
                              ${
                                item.status === "Aktif"
                                  ? "bg-[#ECFDF3] text-[#027A48]"
                                  : "bg-[#FEF3F2] text-[#B42318]"
                              }
                            `}
                          >
                            {item.status}
                          </span>
                        </td>

                        <td className="px-4 py-5">
                          <div className="flex items-center justify-center gap-4">
                            <button
                              type="button"
                              title="Edit lokasi"
                              onClick={() =>
                                handleOpenEditModal(item)
                              }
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
                              title="Hapus lokasi"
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
                    ),
                  )
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="
                        px-4
                        py-16
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Data lokasi tidak ditemukan.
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
              Halaman {currentPage} dari {totalPages}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage(
                    (previous) => previous - 1,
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
                    (previous) => previous + 1,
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

      {/* Modal tambah dan edit */}
      {isModalOpen && (
        <div
          className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-[#101828]/50
            p-4
          "
        >
          <div
            className="
              w-full
              max-w-lg
              rounded-2xl
              bg-white
              shadow-xl
            "
          >
            <div
              className="
                flex
                items-center
                justify-between
                border-b
                border-[#EAECF0]
                px-6
                py-5
              "
            >
              <div>
                <h2 className="text-lg font-semibold text-[#101828]">
                  {editingData
                    ? "Edit Data Lokasi"
                    : "Tambah Data Lokasi"}
                </h2>

                <p className="mt-1 text-sm text-[#98A2B3]">
                  ID lokasi dibuat otomatis oleh sistem.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                className="
                  rounded-lg
                  p-2
                  text-[#667085]
                  transition
                  hover:bg-[#F2F4F7]
                "
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="space-y-5 px-6 py-6">
                <div className="rounded-xl bg-[#F0F9FF] px-4 py-3">
                  <p className="text-xs text-[#667085]">
                    ID lokasi
                  </p>

                  <p className="mt-1 font-semibold text-[#026AA2]">
                    {previewKode}
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Nama Lokasi
                  </label>

                  <input
                    type="text"
                    value={form.namaLokasi}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        namaLokasi: event.target.value,
                      }))
                    }
                    placeholder="Contoh: Rumah Sakit A"
                    required
                    className="
                      w-full
                      rounded-lg
                      border
                      border-[#D0D5DD]
                      px-3
                      py-2.5
                      text-sm
                      outline-none
                      placeholder:text-[#98A2B3]
                      focus:border-[#0EA5E9]
                      focus:ring-2
                      focus:ring-[#0EA5E9]/10
                    "
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Alamat
                  </label>

                  <textarea
                    rows={3}
                    value={form.alamat}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        alamat: event.target.value,
                      }))
                    }
                    placeholder="Masukkan alamat lokasi"
                    required
                    className="
                      w-full
                      resize-none
                      rounded-lg
                      border
                      border-[#D0D5DD]
                      px-3
                      py-2.5
                      text-sm
                      outline-none
                      placeholder:text-[#98A2B3]
                      focus:border-[#0EA5E9]
                      focus:ring-2
                      focus:ring-[#0EA5E9]/10
                    "
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Status
                  </label>

                  <select
                    value={form.status}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        status:
                          event.target.value as StatusLokasi,
                      }))
                    }
                    className="
                      w-full
                      rounded-lg
                      border
                      border-[#D0D5DD]
                      bg-white
                      px-3
                      py-2.5
                      text-sm
                      outline-none
                      focus:border-[#0EA5E9]
                    "
                  >
                    <option value="Aktif">
                      Aktif
                    </option>

                    <option value="Nonaktif">
                      Nonaktif
                    </option>
                  </select>
                </div>
              </div>

              <div
                className="
                  flex
                  justify-end
                  gap-3
                  border-t
                  border-[#EAECF0]
                  px-6
                  py-4
                "
              >
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="
                    rounded-lg
                    border
                    border-[#D0D5DD]
                    px-4
                    py-2.5
                    text-sm
                    font-medium
                    text-[#344054]
                    transition
                    hover:bg-[#F9FAFB]
                  "
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="
                    rounded-lg
                    bg-[#0EA5E9]
                    px-4
                    py-2.5
                    text-sm
                    font-medium
                    text-white
                    transition
                    hover:bg-[#0284C7]
                  "
                >
                  {editingData
                    ? "Simpan Perubahan"
                    : "Tambah Lokasi"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}