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

type JenisKendaraan = "MOBIL" | "MOTOR";

type KeteranganAbodemen =
  | "LANGGANAN"
  | "COMPLIMENT";

type AbodemenData = {
  id: number;
  idAbodemen: string;
  jenisKendaraan: JenisKendaraan;
  harga: number;
  keterangan: KeteranganAbodemen;
  durasiHari: number;
};

type AbodemenForm = {
  jenisKendaraan: JenisKendaraan;
  harga: string;
  keterangan: KeteranganAbodemen;
  durasiHari: string;
};

const initialData: AbodemenData[] = [
  {
    id: 1,
    idAbodemen: "ABN-PPS-0001",
    jenisKendaraan: "MOBIL",
    harga: 150000,
    keterangan: "LANGGANAN",
    durasiHari: 30,
  },
  {
    id: 2,
    idAbodemen: "ABN-PPS-0002",
    jenisKendaraan: "MOTOR",
    harga: 50000,
    keterangan: "LANGGANAN",
    durasiHari: 30,
  },
  {
    id: 3,
    idAbodemen: "ABN-PPS-0003",
    jenisKendaraan: "MOBIL",
    harga: 0,
    keterangan: "COMPLIMENT",
    durasiHari: 30,
  },
  {
    id: 4,
    idAbodemen: "ABN-PPS-0004",
    jenisKendaraan: "MOTOR",
    harga: 0,
    keterangan: "COMPLIMENT",
    durasiHari: 30,
  },
];

const initialForm: AbodemenForm = {
  jenisKendaraan: "MOBIL",
  harga: "0",
  keterangan: "LANGGANAN",
  durasiHari: "30",
};

const getNomorKodeAbodemen = (
  kode: string,
): number => {
  const bagianKode = kode.split("-");
  const nomorTerakhir =
    bagianKode[bagianKode.length - 1];

  const nomor = Number(nomorTerakhir);

  return Number.isNaN(nomor) ? 0 : nomor;
};

const generateKodeAbodemen = (
  dataAbodemen: AbodemenData[],
): string => {
  const nomorTerbesar =
    dataAbodemen.length > 0
      ? Math.max(
          ...dataAbodemen.map((item) =>
            getNomorKodeAbodemen(
              item.idAbodemen,
            ),
          ),
        )
      : 0;

  const nomorBerikutnya = String(
    nomorTerbesar + 1,
  ).padStart(4, "0");

  return `ABN-PPS-${nomorBerikutnya}`;
};

const formatHarga = (harga: number): string => {
  return harga.toLocaleString("id-ID");
};

export default function DataAbodemen() {
  const [data, setData] =
    useState<AbodemenData[]>(initialData);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [editingData, setEditingData] =
    useState<AbodemenData | null>(null);

  const [form, setForm] =
    useState<AbodemenForm>(initialForm);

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
        item.idAbodemen,
        item.jenisKendaraan,
        item.harga,
        item.keterangan,
        item.durasiHari,
      ].some((value) =>
        String(value)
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
    item: AbodemenData,
  ) => {
    setEditingData(item);

    setForm({
      jenisKendaraan: item.jenisKendaraan,
      harga: String(item.harga),
      keterangan: item.keterangan,
      durasiHari: String(item.durasiHari),
    });

    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingData(null);
    setForm(initialForm);
  };

  const handleKeteranganChange = (
    keterangan: KeteranganAbodemen,
  ) => {
    setForm((previous) => ({
      ...previous,
      keterangan,

      // Compliment otomatis gratis.
      harga:
        keterangan === "COMPLIMENT"
          ? "0"
          : previous.harga,
    }));
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const harga = Number(form.harga);
    const durasiHari = Number(
      form.durasiHari,
    );

    if (
      !Number.isFinite(harga) ||
      harga < 0
    ) {
      window.alert(
        "Harga harus berupa angka dan tidak boleh negatif.",
      );

      return;
    }

    if (
      !Number.isInteger(durasiHari) ||
      durasiHari < 1
    ) {
      window.alert(
        "Durasi harus berupa angka minimal 1 hari.",
      );

      return;
    }

    const kombinasiSudahAda = data.some(
      (item) =>
        item.jenisKendaraan ===
          form.jenisKendaraan &&
        item.keterangan ===
          form.keterangan &&
        item.id !== editingData?.id,
    );

    if (kombinasiSudahAda) {
      window.alert(
        `Data ${form.jenisKendaraan} dengan keterangan ${form.keterangan} sudah tersedia.`,
      );

      return;
    }

    if (editingData) {
      setData((previousData) =>
        previousData.map((item) =>
          item.id === editingData.id
            ? {
                ...item,
                jenisKendaraan:
                  form.jenisKendaraan,
                harga:
                  form.keterangan ===
                  "COMPLIMENT"
                    ? 0
                    : harga,
                keterangan:
                  form.keterangan,
                durasiHari,
              }
            : item,
        ),
      );
    } else {
      const dataBaru: AbodemenData = {
        id: Date.now(),
        idAbodemen:
          generateKodeAbodemen(data),
        jenisKendaraan:
          form.jenisKendaraan,
        harga:
          form.keterangan ===
          "COMPLIMENT"
            ? 0
            : harga,
        keterangan: form.keterangan,
        durasiHari,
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
      `Hapus data abodemen "${
        selectedData?.idAbodemen ?? ""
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
      "ID Abodemen",
      "Jenis Kendaraan",
      "Harga",
      "Keterangan",
      "Durasi Waktu/Hari",
    ];

    const rows = filteredData.map(
      (item, index) => [
        index + 1,
        item.idAbodemen,
        item.jenisKendaraan,
        item.harga,
        item.keterangan,
        item.durasiHari,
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
    link.download = "data-abodemen.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const startNumber =
    (currentPage - 1) * dataPerPage;

  const previewKode = editingData
    ? editingData.idAbodemen
    : generateKodeAbodemen(data);

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <Navbar />

      <main className="ml-64 p-8">
        <p className="text-sm text-[#98A2B3]">
          Manajemen › Data Abodemen
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Data Abodemen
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
              Data Abodemen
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
            <table className="w-full min-w-[1000px]">
              <thead className="bg-[#F9FAFB]">
                <tr>
                  <th className="w-16 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    No
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    ID Abodemen
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Jenis Kendaraan
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Harga
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Keterangan
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Durasi Waktu/Hari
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
                          {startNumber +
                            index +
                            1}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm font-medium text-[#344054]">
                          {item.idAbodemen}
                        </td>

                        <td className="px-4 py-5 text-sm text-[#344054]">
                          {item.jenisKendaraan}
                        </td>

                        <td className="px-4 py-5 text-sm text-[#344054]">
                          {formatHarga(item.harga)}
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
                                item.keterangan ===
                                "LANGGANAN"
                                  ? "bg-[#EFF8FF] text-[#026AA2]"
                                  : "bg-[#ECFDF3] text-[#027A48]"
                              }
                            `}
                          >
                            {item.keterangan}
                          </span>
                        </td>

                        <td className="px-4 py-5 text-sm text-[#344054]">
                          {item.durasiHari} hari
                        </td>

                        <td className="px-4 py-5">
                          <div className="flex items-center justify-center gap-4">
                            <button
                              type="button"
                              title="Edit abodemen"
                              onClick={() =>
                                handleOpenEditModal(
                                  item,
                                )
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
                              title="Hapus abodemen"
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
                      colSpan={7}
                      className="
                        px-4
                        py-16
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Data abodemen tidak ditemukan.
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
                    ? "Edit Data Abodemen"
                    : "Tambah Data Abodemen"}
                </h2>

                <p className="mt-1 text-sm text-[#98A2B3]">
                  ID abodemen dibuat otomatis.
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
                    ID Abodemen
                  </p>

                  <p className="mt-1 font-semibold text-[#026AA2]">
                    {previewKode}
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
                      outline-none
                      focus:border-[#0EA5E9]
                    "
                  >
                    <option value="MOBIL">
                      MOBIL
                    </option>

                    <option value="MOTOR">
                      MOTOR
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Keterangan
                  </label>

                  <select
                    value={form.keterangan}
                    onChange={(event) =>
                      handleKeteranganChange(
                        event.target
                          .value as KeteranganAbodemen,
                      )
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
                    <option value="LANGGANAN">
                      LANGGANAN
                    </option>

                    <option value="COMPLIMENT">
                      COMPLIMENT
                    </option>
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
                    disabled={
                      form.keterangan ===
                      "COMPLIMENT"
                    }
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        harga:
                          event.target.value,
                      }))
                    }
                    placeholder="Contoh: 150000"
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
                      focus:border-[#0EA5E9]
                      focus:ring-2
                      focus:ring-[#0EA5E9]/10
                      disabled:cursor-not-allowed
                      disabled:bg-[#F2F4F7]
                      disabled:text-[#98A2B3]
                    "
                  />

                  {form.keterangan ===
                    "COMPLIMENT" && (
                    <p className="mt-2 text-xs text-[#98A2B3]">
                      Harga otomatis Rp 0 untuk
                      jenis compliment.
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Durasi Waktu
                  </label>

                  <div className="relative">
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={form.durasiHari}
                      onChange={(event) =>
                        setForm((previous) => ({
                          ...previous,
                          durasiHari:
                            event.target.value,
                        }))
                      }
                      placeholder="30"
                      required
                      className="
                        w-full
                        rounded-lg
                        border
                        border-[#D0D5DD]
                        py-2.5
                        pl-3
                        pr-16
                        text-sm
                        outline-none
                        focus:border-[#0EA5E9]
                        focus:ring-2
                        focus:ring-[#0EA5E9]/10
                      "
                    />

                    <span
                      className="
                        absolute
                        right-3
                        top-1/2
                        -translate-y-1/2
                        text-sm
                        text-[#667085]
                      "
                    >
                      hari
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-[#F9FAFB] px-4 py-3">
                  <p className="text-xs text-[#667085]">
                    Pratinjau
                  </p>

                  <p className="mt-1 text-sm font-medium text-[#344054]">
                    {form.jenisKendaraan} ·{" "}
                    {form.keterangan}
                  </p>

                  <p className="mt-1 text-sm text-[#667085]">
                    Harga{" "}
                    {formatHarga(
                      Number(form.harga || 0),
                    )}{" "}
                    · {form.durasiHari || 0} hari
                  </p>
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
                    : "Tambah Abodemen"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}