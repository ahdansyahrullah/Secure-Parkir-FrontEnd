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

type LevelUserData = {
  id: number;
  kodeAkses: string;
  levelAkses: string;
};

type LevelUserForm = {
  levelAkses: string;
};

const initialData: LevelUserData[] = [
  {
    id: 1,
    kodeAkses: "LVL-SA-001",
    levelAkses: "Super Admin",
  },
  {
    id: 2,
    kodeAkses: "LVL-ADM-002",
    levelAkses: "Admin",
  },
  {
    id: 3,
    kodeAkses: "LVL-MGT-003",
    levelAkses: "Management",
  },
  {
    id: 4,
    kodeAkses: "LVL-ACC-004",
    levelAkses: "Accounting",
  },
];

const initialForm: LevelUserForm = {
  levelAkses: "",
};

/**
 * Daftar singkatan level yang umum digunakan.
 */
const kodeLevel: Record<string, string> = {
  "SUPER ADMIN": "SA",
  ADMIN: "ADM",
  MANAGEMENT: "MGT",
  ACCOUNTING: "ACC",
  KASIR: "KSR",
  OPERATOR: "OPR",
  SUPERVISOR: "SPV",
  OWNER: "OWN",
  MEMBER: "MBR",
};

/**
 * Membentuk singkatan otomatis apabila nama level
 * belum tersedia pada daftar kodeLevel.
 */
const generateSingkatanLevel = (
  levelAkses: string,
): string => {
  const normalizedLevel = levelAkses
    .trim()
    .toUpperCase();

  if (kodeLevel[normalizedLevel]) {
    return kodeLevel[normalizedLevel];
  }

  const words = normalizedLevel
    .split(/\s+/)
    .filter(Boolean);

  if (words.length > 1) {
    return words
      .map((word) => word.charAt(0))
      .join("")
      .slice(0, 3);
  }

  return normalizedLevel
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 3)
    .padEnd(3, "X");
};

/**
 * Mengambil angka urutan dari kode seperti:
 * LVL-SA-001 menjadi 1.
 */
const getNomorUrut = (
  kodeAkses: string,
): number => {
  const bagianKode = kodeAkses.split("-");
  const nomor = Number(
    bagianKode[bagianKode.length - 1],
  );

  return Number.isNaN(nomor) ? 0 : nomor;
};

/**
 * Membuat kode akses.
 * Contoh: LVL-SA-001.
 */
const generateKodeAkses = (
  levelAkses: string,
  nomorUrut: number,
): string => {
  const singkatan =
    generateSingkatanLevel(levelAkses);

  const nomor = String(nomorUrut).padStart(
    3,
    "0",
  );

  return `LVL-${singkatan}-${nomor}`;
};

export default function LevelUser() {
  const [data, setData] =
    useState<LevelUserData[]>(initialData);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [editingData, setEditingData] =
    useState<LevelUserData | null>(null);

  const [form, setForm] =
    useState<LevelUserForm>(initialForm);

  const dataPerPage = 5;

  /**
   * Memfilter data berdasarkan kode akses
   * atau nama level akses.
   */
  const filteredData = useMemo(() => {
    const keyword = search
      .trim()
      .toLowerCase();

    if (!keyword) {
      return data;
    }

    return data.filter((item) =>
      [
        item.kodeAkses,
        item.levelAkses,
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
    dataPerPage,
  ]);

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
    item: LevelUserData,
  ) => {
    setEditingData(item);

    setForm({
      levelAkses: item.levelAkses,
    });

    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingData(null);
    setForm(initialForm);
  };

  /**
   * Mendapatkan urutan kode berikutnya berdasarkan
   * nomor terbesar yang sudah tersedia.
   */
  const getNextSequence = (): number => {
    if (data.length === 0) {
      return 1;
    }

    const nomorTerbesar = Math.max(
      ...data.map((item) =>
        getNomorUrut(item.kodeAkses),
      ),
    );

    return nomorTerbesar + 1;
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const levelAkses =
      form.levelAkses.trim();

    if (!levelAkses) {
      window.alert(
        "Nama level akses harus diisi.",
      );

      return;
    }

    const levelSudahAda = data.some(
      (item) =>
        item.levelAkses
          .trim()
          .toLowerCase() ===
          levelAkses.toLowerCase() &&
        item.id !== editingData?.id,
    );

    if (levelSudahAda) {
      window.alert(
        "Level akses tersebut sudah tersedia.",
      );

      return;
    }

    if (editingData) {
      const nomorUrut = getNomorUrut(
        editingData.kodeAkses,
      );

      const kodeBaru = generateKodeAkses(
        levelAkses,
        nomorUrut,
      );

      setData((previousData) =>
        previousData.map((item) =>
          item.id === editingData.id
            ? {
                ...item,
                kodeAkses: kodeBaru,
                levelAkses,
              }
            : item,
        ),
      );
    } else {
      const nomorUrut = getNextSequence();

      const dataBaru: LevelUserData = {
        id: Date.now(),
        kodeAkses: generateKodeAkses(
          levelAkses,
          nomorUrut,
        ),
        levelAkses,
      };

      setData((previousData) => [
        ...previousData,
        dataBaru,
      ]);
    }

    handleCloseModal();
  };

  const handleDelete = (
    id: number,
  ) => {
    const selectedData = data.find(
      (item) => item.id === id,
    );

    const confirmed = window.confirm(
      `Hapus level akses "${
        selectedData?.levelAkses ?? ""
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
      "Kode Akses",
      "Level Akses",
    ];

    const rows = filteredData.map(
      (item, index) => [
        index + 1,
        item.kodeAkses,
        item.levelAkses,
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
    link.download = "data-level-user.csv";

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
          Manajemen › Level User
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Daftar Level User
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
              Daftar Level User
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
            <table className="w-full min-w-[700px]">
              <thead className="bg-[#F9FAFB]">
                <tr>
                  <th
                    className="
                      w-16
                      px-4
                      py-4
                      text-left
                      text-xs
                      font-medium
                      text-[#667085]
                    "
                  >
                    No
                  </th>

                  <th
                    className="
                      px-4
                      py-4
                      text-left
                      text-xs
                      font-medium
                      text-[#667085]
                    "
                  >
                    Kode Akses
                  </th>

                  <th
                    className="
                      px-4
                      py-4
                      text-left
                      text-xs
                      font-medium
                      text-[#667085]
                    "
                  >
                    Level Akses
                  </th>

                  <th
                    className="
                      w-28
                      px-4
                      py-4
                      text-center
                      text-xs
                      font-medium
                      text-[#667085]
                    "
                  >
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
                          {item.kodeAkses}
                        </td>

                        <td className="px-4 py-5 text-sm text-[#344054]">
                          {item.levelAkses}
                        </td>

                        <td className="px-4 py-5">
                          <div className="flex items-center justify-center gap-4">
                            <button
                              type="button"
                              title="Edit data"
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
                      colSpan={4}
                      className="
                        px-4
                        py-16
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Data level user tidak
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
              max-w-md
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
                    ? "Edit Level User"
                    : "Tambah Level User"}
                </h2>

                <p className="mt-1 text-sm text-[#98A2B3]">
                  Kode akses akan dibuat
                  secara otomatis.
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
              <div className="px-6 py-6">
                <label className="mb-2 block text-sm font-medium text-[#344054]">
                  Level Akses
                </label>

                <input
                  type="text"
                  value={form.levelAkses}
                  onChange={(event) =>
                    setForm({
                      levelAkses:
                        event.target.value,
                    })
                  }
                  placeholder="Contoh: Kasir"
                  autoFocus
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

                {form.levelAkses.trim() && (
                  <div
                    className="
                      mt-4
                      rounded-lg
                      bg-[#F0F9FF]
                      px-4
                      py-3
                    "
                  >
                    <p className="text-xs text-[#667085]">
                      Pratinjau kode akses
                    </p>

                    <p className="mt-1 font-semibold text-[#026AA2]">
                      {generateKodeAkses(
                        form.levelAkses,
                        editingData
                          ? getNomorUrut(
                              editingData.kodeAkses,
                            )
                          : getNextSequence(),
                      )}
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
                    : "Tambah Data"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}