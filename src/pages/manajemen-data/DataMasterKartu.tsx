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
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

type JenisKendaraan =
  | "MOTOR"
  | "MOBIL"
  | "VALET"
  | "MOTOR INAP"
  | "MOBIL INAP";

type MasterKartuData = {
  id: number;
  noKartu: string;
  jenisKendaraan: JenisKendaraan;
  harga: number;
};

type MasterKartuForm = {
  noKartu: string;
  jenisKendaraan: JenisKendaraan;
  harga: string;
};

const initialData: MasterKartuData[] = [
  {
    id: 1,
    noKartu: "000000CF6AD5E05A",
    jenisKendaraan: "MOBIL",
    harga: 100,
  },
];

const initialForm: MasterKartuForm = {
  noKartu: "",
  jenisKendaraan: "MOTOR",
  harga: "0",
};

const jenisKendaraanOptions: JenisKendaraan[] = [
  "MOTOR",
  "MOBIL",
  "VALET",
  "MOTOR INAP",
  "MOBIL INAP",
];

/**
 * Membuat UID kartu dummy 16 karakter hexadecimal.
 * Contoh: 00A4CF19D882E71B
 *
 * Nanti saat terhubung RFID reader, fungsi ini dapat
 * diganti dengan nilai UID yang diterima dari scanner.
 */
const generateNoKartu = (): string => {
  const karakter = "0123456789ABCDEF";

  return Array.from(
    { length: 16 },
    () =>
      karakter[
        Math.floor(Math.random() * karakter.length)
      ],
  ).join("");
};

export default function DataMasterKartu() {
  const [data, setData] =
    useState<MasterKartuData[]>(initialData);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [editingData, setEditingData] =
    useState<MasterKartuData | null>(null);

  const [form, setForm] =
    useState<MasterKartuForm>(initialForm);

  const dataPerPage = 5;

  const filteredData = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) {
      return data;
    }

    return data.filter((item) =>
      [
        item.noKartu,
        item.jenisKendaraan,
        item.harga,
      ].some((value) =>
        String(value)
          .toLowerCase()
          .includes(keyword),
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

    setForm({
      ...initialForm,
      noKartu: generateNoKartu(),
    });

    setIsModalOpen(true);
  };

  const handleOpenEditModal = (
    item: MasterKartuData,
  ) => {
    setEditingData(item);

    setForm({
      noKartu: item.noKartu,
      jenisKendaraan: item.jenisKendaraan,
      harga: String(item.harga),
    });

    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingData(null);
    setForm(initialForm);
  };

  const handleGenerateNoKartu = () => {
    setForm((previous) => ({
      ...previous,
      noKartu: generateNoKartu(),
    }));
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const noKartu = form.noKartu
      .trim()
      .replace(/\s+/g, "")
      .toUpperCase();

    const harga = Number(form.harga);

    if (!noKartu) {
      window.alert("Nomor kartu harus diisi.");
      return;
    }

    if (noKartu.length < 8) {
      window.alert(
        "Nomor kartu minimal terdiri dari 8 karakter.",
      );

      return;
    }

    if (!Number.isFinite(harga) || harga < 0) {
      window.alert(
        "Harga harus berupa angka dan tidak boleh negatif.",
      );

      return;
    }

    const kartuSudahDigunakan = data.some(
      (item) =>
        item.noKartu.toUpperCase() === noKartu &&
        item.id !== editingData?.id,
    );

    if (kartuSudahDigunakan) {
      window.alert(
        "Nomor kartu tersebut sudah digunakan.",
      );

      return;
    }

    if (editingData) {
      setData((previousData) =>
        previousData.map((item) =>
          item.id === editingData.id
            ? {
                ...item,
                noKartu,
                jenisKendaraan:
                  form.jenisKendaraan,
                harga,
              }
            : item,
        ),
      );
    } else {
      const dataBaru: MasterKartuData = {
        id: Date.now(),
        noKartu,
        jenisKendaraan:
          form.jenisKendaraan,
        harga,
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
      `Hapus kartu "${
        selectedData?.noKartu ?? ""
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
      "No Kartu",
      "Jenis Kendaraan",
      "Harga",
    ];

    const rows = filteredData.map(
      (item, index) => [
        index + 1,
        item.noKartu,
        item.jenisKendaraan,
        item.harga,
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
    link.download = "data-master-kartu.csv";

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
        {/* Breadcrumb */}
        <p className="text-sm text-[#98A2B3]">
          Manajemen › Data Master Kartu
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Data Master Kartu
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
              Data Master Kartu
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
            <table className="w-full min-w-[800px]">
              <thead className="bg-[#F9FAFB]">
                <tr>
                  <th className="w-16 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    No
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    No Kartu
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Jenis Kendaraan
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Harga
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

                        <td className="whitespace-nowrap px-4 py-5 font-mono text-sm font-medium text-[#344054]">
                          {item.noKartu}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.jenisKendaraan}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.harga.toLocaleString(
                            "id-ID",
                          )}
                        </td>

                        <td className="px-4 py-5">
                          <div className="flex items-center justify-center gap-4">
                            <button
                              type="button"
                              title="Edit kartu"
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
                              title="Hapus kartu"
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
                      colSpan={5}
                      className="
                        px-4
                        py-16
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Data master kartu tidak ditemukan.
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
                    ? "Edit Master Kartu"
                    : "Tambah Master Kartu"}
                </h2>

                <p className="mt-1 text-sm text-[#98A2B3]">
                  Masukkan UID kartu dan jenis kendaraan.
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
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Nomor Kartu
                  </label>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={form.noKartu}
                      onChange={(event) =>
                        setForm((previous) => ({
                          ...previous,
                          noKartu:
                            event.target.value.toUpperCase(),
                        }))
                      }
                      placeholder="Tempel atau masukkan UID kartu"
                      autoFocus
                      required
                      className="
                        min-w-0
                        flex-1
                        rounded-lg
                        border
                        border-[#D0D5DD]
                        px-3
                        py-2.5
                        font-mono
                        text-sm
                        uppercase
                        text-[#344054]
                        outline-none
                        placeholder:font-sans
                        placeholder:text-[#98A2B3]
                        focus:border-[#0EA5E9]
                        focus:ring-2
                        focus:ring-[#0EA5E9]/10
                      "
                    />

                    <button
                      type="button"
                      title="Buat UID dummy"
                      onClick={handleGenerateNoKartu}
                      className="
                        flex
                        h-[42px]
                        w-[42px]
                        shrink-0
                        items-center
                        justify-center
                        rounded-lg
                        border
                        border-[#D0D5DD]
                        text-[#667085]
                        transition
                        hover:bg-[#F9FAFB]
                        hover:text-[#0EA5E9]
                      "
                    >
                      <RefreshCw size={17} />
                    </button>
                  </div>

                  <p className="mt-2 text-xs text-[#98A2B3]">
                    Tombol di samping hanya membuat UID dummy
                    untuk pengujian frontend.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Jenis Kendaraan
                  </label>

                  <select
                    value={form.jenisKendaraan}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        jenisKendaraan:
                          event.target
                            .value as JenisKendaraan,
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
                      text-[#344054]
                      outline-none
                      focus:border-[#0EA5E9]
                      focus:ring-2
                      focus:ring-[#0EA5E9]/10
                    "
                  >
                    {jenisKendaraanOptions.map(
                      (jenis) => (
                        <option
                          key={jenis}
                          value={jenis}
                        >
                          {jenis}
                        </option>
                      ),
                    )}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Harga
                  </label>

                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={form.harga}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        harga: event.target.value,
                      }))
                    }
                    placeholder="Contoh: 100"
                    required
                    className="
                      w-full
                      rounded-lg
                      border
                      border-[#D0D5DD]
                      px-3
                      py-2.5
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

                {form.noKartu.trim() && (
                  <div className="rounded-xl bg-[#F0F9FF] px-4 py-3">
                    <p className="text-xs text-[#667085]">
                      Pratinjau kartu
                    </p>

                    <p className="mt-1 font-mono font-semibold text-[#026AA2]">
                      {form.noKartu.toUpperCase()}
                    </p>

                    <p className="mt-1 text-sm text-[#344054]">
                      {form.jenisKendaraan} • Harga{" "}
                      {Number(
                        form.harga || 0,
                      ).toLocaleString("id-ID")}
                    </p>
                  </div>
                )}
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
                    : "Tambah Kartu"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}