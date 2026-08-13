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
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Printer,
  Search,
  Trash2,
  X,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

type JenisKelamin = "L" | "P";

type KasirData = {
  id: number;
  idKasir: string;
  namaKasir: string;
  alamat: string;
  jenisKelamin: JenisKelamin;
  email: string;
  telepon: string;
  username: string;
  password: string;
};

type KasirForm = {
  namaKasir: string;
  alamat: string;
  jenisKelamin: JenisKelamin;
  email: string;
  telepon: string;
  username: string;
  password: string;
};

const initialData: KasirData[] = [
  {
    id: 1,
    idKasir: "KSR-PPS-0001",
    namaKasir: "TEST",
    alamat: "XX",
    jenisKelamin: "L",
    email: "kasir@email.com",
    telepon: "081234567890",
    username: "KASIR",
    password: "kasir123",
  },
];

const initialForm: KasirForm = {
  namaKasir: "",
  alamat: "",
  jenisKelamin: "L",
  email: "",
  telepon: "",
  username: "",
  password: "",
};

/**
 * Mengambil nomor urut:
 * KSR-PPS-0001 menjadi 1.
 */
const getNomorKodeKasir = (kode: string): number => {
  const bagianKode = kode.split("-");
  const nomorTerakhir = bagianKode[bagianKode.length - 1];
  const nomor = Number(nomorTerakhir);

  return Number.isNaN(nomor) ? 0 : nomor;
};

/**
 * Membuat ID kasir otomatis.
 * Contoh: KSR-PPS-0002.
 */
const generateKodeKasir = (
  dataKasir: KasirData[],
): string => {
  const nomorTerbesar =
    dataKasir.length > 0
      ? Math.max(
          ...dataKasir.map((item) =>
            getNomorKodeKasir(item.idKasir),
          ),
        )
      : 0;

  const nomorBerikutnya = String(
    nomorTerbesar + 1,
  ).padStart(4, "0");

  return `KSR-PPS-${nomorBerikutnya}`;
};

const getNamaJenisKelamin = (
  jenisKelamin: JenisKelamin,
): string => {
  return jenisKelamin === "L"
    ? "Laki-laki"
    : "Perempuan";
};

export default function DataUserKasir() {
  const [data, setData] =
    useState<KasirData[]>(initialData);

  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] =
    useState(1);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [editingData, setEditingData] =
    useState<KasirData | null>(null);

  const [form, setForm] =
    useState<KasirForm>(initialForm);

  const [showPassword, setShowPassword] =
    useState(false);

  const filteredData = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) {
      return data;
    }

    return data.filter((item) =>
      [
        item.idKasir,
        item.namaKasir,
        item.alamat,
        item.jenisKelamin,
        getNamaJenisKelamin(item.jenisKelamin),
        item.email,
        item.telepon,
        item.username,
      ].some((value) =>
        String(value)
          .toLowerCase()
          .includes(keyword),
      ),
    );
  }, [data, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredData.length / pageSize),
  );

  const paginatedData = useMemo(() => {
    const startIndex =
      (currentPage - 1) * pageSize;

    return filteredData.slice(
      startIndex,
      startIndex + pageSize,
    );
  }, [currentPage, filteredData, pageSize]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, pageSize]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const handleOpenAddModal = () => {
    setEditingData(null);
    setForm(initialForm);
    setShowPassword(false);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (
    item: KasirData,
  ) => {
    setEditingData(item);

    setForm({
      namaKasir: item.namaKasir,
      alamat: item.alamat,
      jenisKelamin: item.jenisKelamin,
      email: item.email,
      telepon: item.telepon,
      username: item.username,

      // Kosong berarti password lama tetap digunakan.
      password: "",
    });

    setShowPassword(false);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingData(null);
    setForm(initialForm);
    setShowPassword(false);
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const namaKasir = form.namaKasir.trim();
    const alamat = form.alamat.trim();
    const email = form.email
      .trim()
      .toLowerCase();

    const telepon = form.telepon
      .trim()
      .replace(/\s+/g, "");

    const username = form.username
      .trim()
      .toUpperCase();

    const password = form.password.trim();

    if (!namaKasir) {
      window.alert("Nama kasir harus diisi.");
      return;
    }

    if (!alamat) {
      window.alert("Alamat kasir harus diisi.");
      return;
    }

    if (!email) {
      window.alert("Email kasir harus diisi.");
      return;
    }

    if (!telepon) {
      window.alert("Nomor telepon harus diisi.");
      return;
    }

    if (!username) {
      window.alert("Username harus diisi.");
      return;
    }

    if (!editingData && password.length < 6) {
      window.alert(
        "Password minimal terdiri dari 6 karakter.",
      );

      return;
    }

    if (
      editingData &&
      password &&
      password.length < 6
    ) {
      window.alert(
        "Password baru minimal terdiri dari 6 karakter.",
      );

      return;
    }

    const emailSudahDigunakan = data.some(
      (item) =>
        item.email.toLowerCase() === email &&
        item.id !== editingData?.id,
    );

    if (emailSudahDigunakan) {
      window.alert(
        "Email tersebut sudah digunakan oleh kasir lain.",
      );

      return;
    }

    const usernameSudahDigunakan = data.some(
      (item) =>
        item.username.toLowerCase() ===
          username.toLowerCase() &&
        item.id !== editingData?.id,
    );

    if (usernameSudahDigunakan) {
      window.alert(
        "Username tersebut sudah digunakan.",
      );

      return;
    }

    if (editingData) {
      setData((previousData) =>
        previousData.map((item) =>
          item.id === editingData.id
            ? {
                ...item,
                namaKasir,
                alamat,
                jenisKelamin:
                  form.jenisKelamin,
                email,
                telepon,
                username,

                // Jika kosong, password lama dipertahankan.
                password:
                  password || item.password,
              }
            : item,
        ),
      );
    } else {
      const dataBaru: KasirData = {
        id: Date.now(),
        idKasir: generateKodeKasir(data),
        namaKasir,
        alamat,
        jenisKelamin: form.jenisKelamin,
        email,
        telepon,
        username,
        password,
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
      `Hapus data kasir "${
        selectedData?.namaKasir ?? ""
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
      "ID Kasir",
      "Nama Kasir",
      "Alamat",
      "Jenis Kelamin",
      "Email",
      "Telepon",
      "Username",
      "Password",
    ];

    const rows = filteredData.map(
      (item, index) => [
        index + 1,
        item.idKasir,
        item.namaKasir,
        item.alamat,
        getNamaJenisKelamin(
          item.jenisKelamin,
        ),
        item.email,
        item.telepon,
        item.username,

        // Password asli tidak dimasukkan ke file ekspor.
        "********",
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
    link.download = "data-user-kasir.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const startNumber =
    (currentPage - 1) * pageSize;

  const previewKode = editingData
    ? editingData.idKasir
    : generateKodeKasir(data);

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <Navbar />

      <main className="ml-64 p-8">
        {/* Breadcrumb */}
        <p className="text-sm text-[#98A2B3]">
          Manajemen › Data User Kasir
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Data Kasir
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
              Data Kasir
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

          {/* Filter dan pencarian */}
          <div
            className="
              flex
              flex-wrap
              items-center
              justify-between
              gap-4
              px-5
              py-4
            "
          >
            <div className="flex items-center gap-2">
              <select
                value={pageSize}
                onChange={(event) =>
                  setPageSize(
                    Number(event.target.value),
                  )
                }
                className="
                  rounded-lg
                  border
                  border-[#D0D5DD]
                  bg-white
                  px-3
                  py-2
                  text-sm
                  text-[#344054]
                  outline-none
                  focus:border-[#0EA5E9]
                "
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>

              <span className="text-sm text-[#667085]">
                data per halaman
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative w-52">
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

              <p className="whitespace-nowrap text-sm text-[#98A2B3]">
                {filteredData.length} data
              </p>
            </div>
          </div>

          {/* Tabel */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1450px]">
              <thead className="bg-[#F9FAFB]">
                <tr>
                  {[
                    "No",
                    "ID Kasir",
                    "Nama Kasir",
                    "Alamat",
                    "JK",
                    "Email",
                    "Telp",
                    "Username",
                    "Password",
                    "Opsi",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className={`
                        whitespace-nowrap
                        px-4
                        py-4
                        text-xs
                        font-medium
                        text-[#667085]
                        ${
                          heading === "Opsi"
                            ? "text-center"
                            : "text-left"
                        }
                      `}
                    >
                      {heading}
                    </th>
                  ))}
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
                          {item.idKasir}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.namaKasir}
                        </td>

                        <td className="px-4 py-5 text-sm text-[#344054]">
                          {item.alamat}
                        </td>

                        <td className="px-4 py-5 text-sm text-[#344054]">
                          {item.jenisKelamin}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.email}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.telepon}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm font-medium text-[#344054]">
                          {item.username}
                        </td>

                        <td className="px-4 py-5 font-mono text-sm text-[#667085]">
                          ••••••••
                        </td>

                        <td className="px-4 py-5">
                          <div className="flex items-center justify-center gap-4">
                            <button
                              type="button"
                              title="Edit kasir"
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
                              title="Hapus kasir"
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
                      colSpan={10}
                      className="
                        px-4
                        py-16
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Data kasir tidak ditemukan.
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
              max-h-[90vh]
              w-full
              max-w-3xl
              overflow-y-auto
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
                    ? "Edit Data Kasir"
                    : "Tambah Data Kasir"}
                </h2>

                <p className="mt-1 text-sm text-[#98A2B3]">
                  ID kasir dibuat otomatis oleh sistem.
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
              <div className="grid grid-cols-2 gap-5 px-6 py-6">
                {/* Preview ID */}
                <div className="col-span-2 rounded-xl bg-[#F0F9FF] px-4 py-3">
                  <p className="text-xs text-[#667085]">
                    ID Kasir
                  </p>

                  <p className="mt-1 font-semibold text-[#026AA2]">
                    {previewKode}
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Nama Kasir
                  </label>

                  <input
                    type="text"
                    value={form.namaKasir}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        namaKasir:
                          event.target.value,
                      }))
                    }
                    placeholder="Masukkan nama kasir"
                    autoFocus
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
                    "
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Jenis Kelamin
                  </label>

                  <select
                    value={form.jenisKelamin}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        jenisKelamin:
                          event.target
                            .value as JenisKelamin,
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
                    <option value="L">
                      Laki-laki
                    </option>

                    <option value="P">
                      Perempuan
                    </option>
                  </select>
                </div>

                <div className="col-span-2">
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
                    placeholder="Masukkan alamat kasir"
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
                      focus:border-[#0EA5E9]
                      focus:ring-2
                      focus:ring-[#0EA5E9]/10
                    "
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Email
                  </label>

                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        email: event.target.value,
                      }))
                    }
                    placeholder="kasir@email.com"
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
                    "
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Nomor Telepon
                  </label>

                  <input
                    type="tel"
                    value={form.telepon}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        telepon: event.target.value,
                      }))
                    }
                    placeholder="081234567890"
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
                    "
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Username
                  </label>

                  <input
                    type="text"
                    value={form.username}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        username:
                          event.target.value,
                      }))
                    }
                    placeholder="KASIR"
                    required
                    className="
                      w-full
                      rounded-lg
                      border
                      border-[#D0D5DD]
                      px-3
                      py-2.5
                      text-sm
                      uppercase
                      outline-none
                      focus:border-[#0EA5E9]
                      focus:ring-2
                      focus:ring-[#0EA5E9]/10
                    "
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Password
                  </label>

                  <div className="relative">
                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      value={form.password}
                      onChange={(event) =>
                        setForm((previous) => ({
                          ...previous,
                          password:
                            event.target.value,
                        }))
                      }
                      placeholder={
                        editingData
                          ? "Kosongkan jika tidak diubah"
                          : "Minimal 6 karakter"
                      }
                      required={!editingData}
                      className="
                        w-full
                        rounded-lg
                        border
                        border-[#D0D5DD]
                        py-2.5
                        pl-3
                        pr-11
                        text-sm
                        outline-none
                        focus:border-[#0EA5E9]
                        focus:ring-2
                        focus:ring-[#0EA5E9]/10
                      "
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(
                          (previous) => !previous,
                        )
                      }
                      className="
                        absolute
                        right-3
                        top-1/2
                        -translate-y-1/2
                        text-[#98A2B3]
                        hover:text-[#344054]
                      "
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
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
                    : "Tambah Kasir"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}