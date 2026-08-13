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

type LevelAkses =
  | "Super Admin"
  | "Admin"
  | "Management"
  | "Accounting";

type LokasiAkses =
  | "Semua Lokasi"
  | "PPS — Jakarta"
  | "PPS — Bandung"
  | "PPS — Surabaya";

type AdministratorData = {
  id: number;
  kodeAdministrator: string;
  nama: string;
  email: string;
  telepon: string;
  alamat: string;
  username: string;
  password: string;
  levelAkses: LevelAkses;
  lokasiAkses: LokasiAkses;
};

type AdministratorForm = {
  nama: string;
  email: string;
  telepon: string;
  alamat: string;
  username: string;
  password: string;
  levelAkses: LevelAkses;
  lokasiAkses: LokasiAkses;
};

const initialData: AdministratorData[] = [
  {
    id: 1,
    kodeAdministrator: "ADM-PPS-0001",
    nama: "Superadmin",
    email: "admin@gmail.com",
    telepon: "123",
    alamat: "Bandung",
    username: "superadmin",
    password: "superadmin123",
    levelAkses: "Super Admin",
    lokasiAkses: "Semua Lokasi",
  },
];

const initialForm: AdministratorForm = {
  nama: "",
  email: "",
  telepon: "",
  alamat: "",
  username: "",
  password: "",
  levelAkses: "Admin",
  lokasiAkses: "PPS — Jakarta",
};

const levelAksesOptions: LevelAkses[] = [
  "Super Admin",
  "Admin",
  "Management",
  "Accounting",
];

const lokasiAksesOptions: LokasiAkses[] = [
  "Semua Lokasi",
  "PPS — Jakarta",
  "PPS — Bandung",
  "PPS — Surabaya",
];

/**
 * Mengambil nomor urut dari kode:
 * ADM-PPS-0001 menjadi 1.
 */
const getNomorKodeAdministrator = (
  kode: string,
): number => {
  const bagianKode = kode.split("-");
  const nomorTerakhir =
    bagianKode[bagianKode.length - 1];

  const nomor = Number(nomorTerakhir);

  return Number.isNaN(nomor) ? 0 : nomor;
};

/**
 * Membuat kode administrator otomatis.
 */
const generateKodeAdministrator = (
  dataAdministrator: AdministratorData[],
): string => {
  const nomorTerbesar =
    dataAdministrator.length > 0
      ? Math.max(
          ...dataAdministrator.map((item) =>
            getNomorKodeAdministrator(
              item.kodeAdministrator,
            ),
          ),
        )
      : 0;

  const nomorBerikutnya = String(
    nomorTerbesar + 1,
  ).padStart(4, "0");

  return `ADM-PPS-${nomorBerikutnya}`;
};

export default function DataAdministrator() {
  const [data, setData] =
    useState<AdministratorData[]>(initialData);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [pageSize, setPageSize] =
    useState(5);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [editingData, setEditingData] =
    useState<AdministratorData | null>(null);

  const [form, setForm] =
    useState<AdministratorForm>(initialForm);

  const [showPassword, setShowPassword] =
    useState(false);

  const filteredData = useMemo(() => {
    const keyword = search
      .trim()
      .toLowerCase();

    if (!keyword) {
      return data;
    }

    return data.filter((item) =>
      [
        item.kodeAdministrator,
        item.nama,
        item.email,
        item.telepon,
        item.alamat,
        item.username,
        item.levelAkses,
        item.lokasiAkses,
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
      filteredData.length / pageSize,
    ),
  );

  const paginatedData = useMemo(() => {
    const startIndex =
      (currentPage - 1) * pageSize;

    return filteredData.slice(
      startIndex,
      startIndex + pageSize,
    );
  }, [
    currentPage,
    filteredData,
    pageSize,
  ]);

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
    item: AdministratorData,
  ) => {
    setEditingData(item);

    setForm({
      nama: item.nama,
      email: item.email,
      telepon: item.telepon,
      alamat: item.alamat,
      username: item.username,

      // Kosong berarti password lama dipertahankan.
      password: "",

      levelAkses: item.levelAkses,
      lokasiAkses: item.lokasiAkses,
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

    const nama = form.nama.trim();

    const email = form.email
      .trim()
      .toLowerCase();

    const telepon = form.telepon
      .trim()
      .replace(/\s+/g, "");

    const alamat = form.alamat.trim();

    const username = form.username
      .trim()
      .toLowerCase();

    const password = form.password.trim();

    if (!nama) {
      window.alert(
        "Nama administrator harus diisi.",
      );

      return;
    }

    if (!email) {
      window.alert(
        "Email administrator harus diisi.",
      );

      return;
    }

    if (!telepon) {
      window.alert(
        "Nomor telepon harus diisi.",
      );

      return;
    }

    if (!alamat) {
      window.alert(
        "Alamat administrator harus diisi.",
      );

      return;
    }

    if (!username) {
      window.alert(
        "Username administrator harus diisi.",
      );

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
        "Email tersebut sudah digunakan oleh administrator lain.",
      );

      return;
    }

    const usernameSudahDigunakan =
      data.some(
        (item) =>
          item.username.toLowerCase() ===
            username &&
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
                nama,
                email,
                telepon,
                alamat,
                username,
                password:
                  password || item.password,
                levelAkses:
                  form.levelAkses,
                lokasiAkses:
                  form.lokasiAkses,
              }
            : item,
        ),
      );
    } else {
      const dataBaru: AdministratorData = {
        id: Date.now(),
        kodeAdministrator:
          generateKodeAdministrator(data),
        nama,
        email,
        telepon,
        alamat,
        username,
        password,
        levelAkses: form.levelAkses,
        lokasiAkses: form.lokasiAkses,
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

    if (
      selectedData?.levelAkses ===
        "Super Admin" &&
      data.filter(
        (item) =>
          item.levelAkses ===
          "Super Admin",
      ).length === 1
    ) {
      window.alert(
        "Super Admin terakhir tidak dapat dihapus.",
      );

      return;
    }

    const confirmed = window.confirm(
      `Hapus administrator "${
        selectedData?.nama ?? ""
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
      "Kode Administrator",
      "Nama",
      "Email",
      "Telepon",
      "Alamat",
      "Username",
      "Level Akses",
      "Lokasi Akses",
    ];

    const rows = filteredData.map(
      (item, index) => [
        index + 1,
        item.kodeAdministrator,
        item.nama,
        item.email,
        item.telepon,
        item.alamat,
        item.username,
        item.levelAkses,
        item.lokasiAkses,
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
      "data-administrator.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const startNumber =
    (currentPage - 1) * pageSize;

  const previewKode = editingData
    ? editingData.kodeAdministrator
    : generateKodeAdministrator(data);

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <Navbar />

      <main className="ml-64 p-8">
        {/* Breadcrumb */}
        <p className="text-sm text-[#98A2B3]">
          Manajemen › Data Administrator
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Manajemen Administrator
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
              Manajemen Administrator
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
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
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
            <table className="w-full min-w-[1350px]">
              <thead className="bg-[#F9FAFB]">
                <tr>
                  {[
                    "No",
                    "Nama",
                    "Email",
                    "Telp",
                    "Alamat",
                    "Username",
                    "Level Akses",
                    "Lokasi Akses",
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
                          {startNumber +
                            index +
                            1}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm font-medium text-[#344054]">
                          {item.nama}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.email}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.telepon}
                        </td>

                        <td className="px-4 py-5 text-sm text-[#344054]">
                          {item.alamat}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.username}
                        </td>

                        <td className="px-4 py-5">
                          <span
                            className={`
                              inline-flex
                              whitespace-nowrap
                              rounded-full
                              px-2.5
                              py-1
                              text-xs
                              font-medium
                              ${
                                item.levelAkses ===
                                "Super Admin"
                                  ? "bg-[#F4F3FF] text-[#5925DC]"
                                  : item.levelAkses ===
                                      "Admin"
                                    ? "bg-[#EFF8FF] text-[#026AA2]"
                                    : item.levelAkses ===
                                        "Management"
                                      ? "bg-[#ECFDF3] text-[#027A48]"
                                      : "bg-[#FFF6ED] text-[#C4320A]"
                              }
                            `}
                          >
                            {item.levelAkses}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.lokasiAkses}
                        </td>

                        <td className="px-4 py-5">
                          <div className="flex items-center justify-center gap-4">
                            <button
                              type="button"
                              title="Edit administrator"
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
                              title="Hapus administrator"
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
                      colSpan={9}
                      className="
                        px-4
                        py-16
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Data administrator tidak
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
                    ? "Edit Administrator"
                    : "Tambah Administrator"}
                </h2>

                <p className="mt-1 text-sm text-[#98A2B3]">
                  Kode administrator dibuat
                  otomatis oleh sistem.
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
                {/* Preview kode */}
                <div className="col-span-2 rounded-xl bg-[#F0F9FF] px-4 py-3">
                  <p className="text-xs text-[#667085]">
                    Kode Administrator
                  </p>

                  <p className="mt-1 font-semibold text-[#026AA2]">
                    {previewKode}
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Nama
                  </label>

                  <input
                    type="text"
                    value={form.nama}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        nama: event.target.value,
                      }))
                    }
                    placeholder="Nama administrator"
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
                    placeholder="admin@email.com"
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
                        telepon:
                          event.target.value,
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
                    placeholder="username"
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
                        alamat:
                          event.target.value,
                      }))
                    }
                    placeholder="Alamat administrator"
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
                    Level Akses
                  </label>

                  <select
                    value={form.levelAkses}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        levelAkses:
                          event.target
                            .value as LevelAkses,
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
                    {levelAksesOptions.map(
                      (level) => (
                        <option
                          key={level}
                          value={level}
                        >
                          {level}
                        </option>
                      ),
                    )}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Lokasi Akses
                  </label>

                  <select
                    value={form.lokasiAkses}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        lokasiAkses:
                          event.target
                            .value as LokasiAkses,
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
                    {lokasiAksesOptions.map(
                      (lokasi) => (
                        <option
                          key={lokasi}
                          value={lokasi}
                        >
                          {lokasi}
                        </option>
                      ),
                    )}
                  </select>
                </div>

                <div className="col-span-2">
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
                          (previous) =>
                            !previous,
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
                    : "Tambah Administrator"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}