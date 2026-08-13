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

type JenisKendaraan =
  | "MOTOR"
  | "MOBIL"
  | "MOTOR INAP"
  | "MOBIL INAP";

type MemberData = {
  id: number;
  lokasi: string;
  kode: string;
  nama: string;
  alamat: string;
  email: string;
  kelompok: string;
  jenisKendaraan: JenisKendaraan;
  tanggalDaftar: string;
  tanggalExpired: string;
};

type MemberForm = {
  lokasi: string;
  nama: string;
  alamat: string;
  email: string;
  kelompok: string;
  jenisKendaraan: JenisKendaraan;
  tanggalDaftar: string;
  tanggalExpired: string;
};

const initialData: MemberData[] = [
  {
    id: 1,
    lokasi: "Putra Perwira Sejati",
    kode: "MBR-PPS-000001",
    nama: "Budi Santoso",
    alamat: "Jl. Sudirman No.10",
    email: "budi@email.com",
    kelompok: "Karyawan",
    jenisKendaraan: "MOBIL",
    tanggalDaftar: "2024-01-15",
    tanggalExpired: "2025-01-15",
  },
  {
    id: 2,
    lokasi: "Putra Perwira Sejati",
    kode: "MBR-PPS-000002",
    nama: "Sari Dewi",
    alamat: "Jl. Gatot Subroto No.5",
    email: "sari@email.com",
    kelompok: "Karyawan",
    jenisKendaraan: "MOTOR",
    tanggalDaftar: "2024-02-20",
    tanggalExpired: "2025-02-20",
  },
  {
    id: 3,
    lokasi: "Putra Perwira Sejati",
    kode: "MBR-PPS-000003",
    nama: "Ahmad Fauzi",
    alamat: "Jl. HR Rasuna Said No.3",
    email: "ahmad@email.com",
    kelompok: "Karyawan",
    jenisKendaraan: "MOBIL",
    tanggalDaftar: "2024-03-10",
    tanggalExpired: "2025-03-10",
  },
];

const getToday = (): string => {
  const date = new Date();
  const timezoneOffset = date.getTimezoneOffset() * 60_000;

  return new Date(date.getTime() - timezoneOffset)
    .toISOString()
    .slice(0, 10);
};

const addOneYear = (dateValue: string): string => {
  const date = new Date(`${dateValue}T00:00:00`);

  date.setFullYear(date.getFullYear() + 1);

  const timezoneOffset = date.getTimezoneOffset() * 60_000;

  return new Date(date.getTime() - timezoneOffset)
    .toISOString()
    .slice(0, 10);
};

const initialForm: MemberForm = {
  lokasi: "Putra Perwira Sejati",
  nama: "",
  alamat: "",
  email: "",
  kelompok: "Karyawan",
  jenisKendaraan: "MOTOR",
  tanggalDaftar: getToday(),
  tanggalExpired: addOneYear(getToday()),
};

/**
 * Mengambil nomor terakhir dari kode:
 * MBR-PPS-000001 menjadi 1.
 */
const getNomorKodeMember = (kode: string): number => {
  const bagianKode = kode.split("-");
  const nomorTerakhir = bagianKode[bagianKode.length - 1];
  const nomor = Number(nomorTerakhir);

  return Number.isNaN(nomor) ? 0 : nomor;
};

/**
 * Membuat kode member otomatis.
 * Contoh: MBR-PPS-000004.
 */
const generateKodeMember = (
  dataMember: MemberData[],
  kodeLokasi = "PPS",
): string => {
  const nomorTerbesar =
    dataMember.length > 0
      ? Math.max(
          ...dataMember.map((item) =>
            getNomorKodeMember(item.kode),
          ),
        )
      : 0;

  const nomorBerikutnya = String(
    nomorTerbesar + 1,
  ).padStart(6, "0");

  return `MBR-${kodeLokasi}-${nomorBerikutnya}`;
};

export default function DataMember() {
  const [data, setData] =
    useState<MemberData[]>(initialData);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [editingData, setEditingData] =
    useState<MemberData | null>(null);

  const [form, setForm] =
    useState<MemberForm>(initialForm);

  const dataPerPage = 5;

  const filteredData = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) {
      return data;
    }

    return data.filter((item) =>
      [
        item.lokasi,
        item.kode,
        item.nama,
        item.alamat,
        item.email,
        item.kelompok,
        item.jenisKendaraan,
        item.tanggalDaftar,
        item.tanggalExpired,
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
    const tanggalDaftar = getToday();

    setEditingData(null);

    setForm({
      ...initialForm,
      tanggalDaftar,
      tanggalExpired: addOneYear(tanggalDaftar),
    });

    setIsModalOpen(true);
  };

  const handleOpenEditModal = (
    item: MemberData,
  ) => {
    setEditingData(item);

    setForm({
      lokasi: item.lokasi,
      nama: item.nama,
      alamat: item.alamat,
      email: item.email,
      kelompok: item.kelompok,
      jenisKendaraan: item.jenisKendaraan,
      tanggalDaftar: item.tanggalDaftar,
      tanggalExpired: item.tanggalExpired,
    });

    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingData(null);
    setForm(initialForm);
  };

  const handleTanggalDaftarChange = (
    tanggalDaftar: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      tanggalDaftar,
      tanggalExpired: tanggalDaftar
        ? addOneYear(tanggalDaftar)
        : previous.tanggalExpired,
    }));
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const nama = form.nama.trim();
    const email = form.email.trim().toLowerCase();

    if (!nama) {
      window.alert("Nama member harus diisi.");
      return;
    }

    if (!form.alamat.trim()) {
      window.alert("Alamat member harus diisi.");
      return;
    }

    if (!email) {
      window.alert("Email member harus diisi.");
      return;
    }

    if (
      form.tanggalExpired < form.tanggalDaftar
    ) {
      window.alert(
        "Tanggal expired tidak boleh lebih awal dari tanggal daftar.",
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
        "Email tersebut sudah digunakan oleh member lain.",
      );

      return;
    }

    if (editingData) {
      setData((previousData) =>
        previousData.map((item) =>
          item.id === editingData.id
            ? {
                ...item,
                lokasi: form.lokasi.trim(),
                nama,
                alamat: form.alamat.trim(),
                email,
                kelompok: form.kelompok,
                jenisKendaraan:
                  form.jenisKendaraan,
                tanggalDaftar:
                  form.tanggalDaftar,
                tanggalExpired:
                  form.tanggalExpired,
              }
            : item,
        ),
      );
    } else {
      const dataBaru: MemberData = {
        id: Date.now(),
        lokasi: form.lokasi.trim(),
        kode: generateKodeMember(data),
        nama,
        alamat: form.alamat.trim(),
        email,
        kelompok: form.kelompok,
        jenisKendaraan:
          form.jenisKendaraan,
        tanggalDaftar:
          form.tanggalDaftar,
        tanggalExpired:
          form.tanggalExpired,
      };

      setData((previousData) => [
        ...previousData,
        dataBaru,
      ]);
    }

    handleCloseModal();
  };

  const handleDelete = (id: number) => {
    const selectedMember = data.find(
      (item) => item.id === id,
    );

    const confirmed = window.confirm(
      `Hapus member "${
        selectedMember?.nama ?? ""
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
      "Lokasi",
      "Kode Member",
      "Nama",
      "Alamat",
      "Email",
      "Kelompok",
      "Jenis Kendaraan",
      "Tanggal Daftar",
      "Tanggal Expired",
    ];

    const rows = filteredData.map(
      (item, index) => [
        index + 1,
        item.lokasi,
        item.kode,
        item.nama,
        item.alamat,
        item.email,
        item.kelompok,
        item.jenisKendaraan,
        item.tanggalDaftar,
        item.tanggalExpired,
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
    link.download = "data-member.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const startNumber =
    (currentPage - 1) * dataPerPage;

  const previewKode = editingData
    ? editingData.kode
    : generateKodeMember(data);

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <Navbar />

      <main className="ml-64 p-8">
        {/* Breadcrumb */}
        <p className="text-sm text-[#98A2B3]">
          Manajemen › Data Member
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Daftar Member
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
              Daftar Member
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
            <table className="w-full min-w-[1400px]">
              <thead className="bg-[#F9FAFB]">
                <tr>
                  {[
                    "No",
                    "Lokasi",
                    "Kode",
                    "Nama",
                    "Alamat",
                    "Email",
                    "Kelompok",
                    "Jenis Kendaraan",
                    "Tgl Daftar",
                    "Tgl Expired",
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

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.lokasi}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm font-medium text-[#344054]">
                          {item.kode}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.nama}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.alamat}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.email}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.kelompok}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.jenisKendaraan}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.tanggalDaftar}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.tanggalExpired}
                        </td>

                        <td className="px-4 py-5">
                          <div className="flex items-center justify-center gap-4">
                            <button
                              type="button"
                              title="Edit member"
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
                              title="Hapus member"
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
                      colSpan={11}
                      className="
                        px-4
                        py-16
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Data member tidak ditemukan.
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
                    ? "Edit Data Member"
                    : "Tambah Data Member"}
                </h2>

                <p className="mt-1 text-sm text-[#98A2B3]">
                  Kode member dibuat otomatis oleh sistem.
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
                    Kode member
                  </p>

                  <p className="mt-1 font-semibold text-[#026AA2]">
                    {previewKode}
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Lokasi
                  </label>

                  <input
                    type="text"
                    value={form.lokasi}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        lokasi: event.target.value,
                      }))
                    }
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
                    Nama Member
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
                    placeholder="Masukkan nama lengkap"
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
                        alamat: event.target.value,
                      }))
                    }
                    placeholder="Masukkan alamat member"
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
                    placeholder="nama@email.com"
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
                    Kelompok
                  </label>

                  <select
                    value={form.kelompok}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        kelompok: event.target.value,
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
                    <option value="Karyawan">
                      Karyawan
                    </option>

                    <option value="Tenant">
                      Tenant
                    </option>

                    <option value="VIP">
                      VIP
                    </option>

                    <option value="Umum">
                      Umum
                    </option>
                  </select>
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
                    <option value="MOTOR">
                      MOTOR
                    </option>

                    <option value="MOBIL">
                      MOBIL
                    </option>

                    <option value="MOTOR INAP">
                      MOTOR INAP
                    </option>

                    <option value="MOBIL INAP">
                      MOBIL INAP
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Tanggal Daftar
                  </label>

                  <input
                    type="date"
                    value={form.tanggalDaftar}
                    onChange={(event) =>
                      handleTanggalDaftarChange(
                        event.target.value,
                      )
                    }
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
                    "
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Tanggal Expired
                  </label>

                  <input
                    type="date"
                    min={form.tanggalDaftar}
                    value={form.tanggalExpired}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        tanggalExpired:
                          event.target.value,
                      }))
                    }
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
                    "
                  />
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
                    : "Tambah Member"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}