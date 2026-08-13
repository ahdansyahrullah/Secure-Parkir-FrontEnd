import {
  type FormEvent,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  Pencil,
  Plus,
  Printer,
  Search,
  Trash2,
  X,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

type TenanceData = {
  id: number;
  idTenance: string;
  namaPemilik: string;
  namaPerusahaan: string;
  lokasi: string;
  alamatPemilik: string;
  nomorTelepon: string;
  kapasitas: number;
  sisaCheckIn: number;
};

type TenanceForm = {
  namaPemilik: string;
  namaPerusahaan: string;
  lokasi: string;
  alamatPemilik: string;
  nomorTelepon: string;
  kapasitas: string;
  sisaCheckIn: string;
};

/*
 * Dibuat kosong agar sesuai dengan tampilan referensi.
 * Nantinya data dapat diambil dari backend atau database.
 */
const initialData: TenanceData[] = [];

const initialForm: TenanceForm = {
  namaPemilik: "",
  namaPerusahaan: "",
  lokasi: "PPS — Jakarta",
  alamatPemilik: "",
  nomorTelepon: "",
  kapasitas: "1",
  sisaCheckIn: "1",
};

const lokasiOptions = [
  "PPS — Jakarta",
  "PPS — Bandung",
  "PPS — Surabaya",
];

/**
 * Mengambil nomor urut dari:
 * TNC-PPS-0001 menjadi 1.
 */
const getNomorKodeTenance = (
  kode: string,
): number => {
  const bagianKode = kode.split("-");
  const nomorTerakhir =
    bagianKode[bagianKode.length - 1];

  const nomor = Number(nomorTerakhir);

  return Number.isNaN(nomor) ? 0 : nomor;
};

/**
 * Membuat ID tenance otomatis.
 */
const generateKodeTenance = (
  dataTenance: TenanceData[],
): string => {
  const nomorTerbesar =
    dataTenance.length > 0
      ? Math.max(
          ...dataTenance.map((item) =>
            getNomorKodeTenance(
              item.idTenance,
            ),
          ),
        )
      : 0;

  const nomorBerikutnya = String(
    nomorTerbesar + 1,
  ).padStart(4, "0");

  return `TNC-PPS-${nomorBerikutnya}`;
};

export default function DataTenance() {
  const [data, setData] =
    useState<TenanceData[]>(initialData);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [editingData, setEditingData] =
    useState<TenanceData | null>(null);

  const [form, setForm] =
    useState<TenanceForm>(initialForm);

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
        item.idTenance,
        item.namaPemilik,
        item.namaPerusahaan,
        item.lokasi,
        item.alamatPemilik,
        item.nomorTelepon,
        item.kapasitas,
        item.sisaCheckIn,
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
    item: TenanceData,
  ) => {
    setEditingData(item);

    setForm({
      namaPemilik: item.namaPemilik,
      namaPerusahaan: item.namaPerusahaan,
      lokasi: item.lokasi,
      alamatPemilik: item.alamatPemilik,
      nomorTelepon: item.nomorTelepon,
      kapasitas: String(item.kapasitas),
      sisaCheckIn: String(item.sisaCheckIn),
    });

    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingData(null);
    setForm(initialForm);
  };

  const handleKapasitasChange = (
    value: string,
  ) => {
    const kapasitasBaru = Math.max(
      0,
      Number(value) || 0,
    );

    setForm((previous) => {
      const sisaSekarang =
        Number(previous.sisaCheckIn) || 0;

      return {
        ...previous,
        kapasitas: value,
        sisaCheckIn: String(
          Math.min(
            sisaSekarang,
            kapasitasBaru,
          ),
        ),
      };
    });
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const namaPemilik =
      form.namaPemilik.trim();

    const namaPerusahaan =
      form.namaPerusahaan.trim();

    const lokasi = form.lokasi.trim();

    const alamatPemilik =
      form.alamatPemilik.trim();

    const nomorTelepon = form.nomorTelepon
      .trim()
      .replace(/\s+/g, "");

    const kapasitas = Number(
      form.kapasitas,
    );

    const sisaCheckIn = Number(
      form.sisaCheckIn,
    );

    if (!namaPemilik) {
      window.alert(
        "Nama pemilik harus diisi.",
      );

      return;
    }

    if (!namaPerusahaan) {
      window.alert(
        "Nama perusahaan harus diisi.",
      );

      return;
    }

    if (!lokasi) {
      window.alert(
        "Lokasi harus dipilih.",
      );

      return;
    }

    if (!alamatPemilik) {
      window.alert(
        "Alamat pemilik harus diisi.",
      );

      return;
    }

    if (!nomorTelepon) {
      window.alert(
        "Nomor telepon harus diisi.",
      );

      return;
    }

    if (
      !Number.isInteger(kapasitas) ||
      kapasitas < 1
    ) {
      window.alert(
        "Kapasitas minimal harus 1.",
      );

      return;
    }

    if (
      !Number.isInteger(sisaCheckIn) ||
      sisaCheckIn < 0
    ) {
      window.alert(
        "Sisa check in tidak boleh negatif.",
      );

      return;
    }

    if (sisaCheckIn > kapasitas) {
      window.alert(
        "Sisa check in tidak boleh melebihi kapasitas.",
      );

      return;
    }

    const perusahaanSudahAda = data.some(
      (item) =>
        item.namaPerusahaan
          .trim()
          .toLowerCase() ===
          namaPerusahaan.toLowerCase() &&
        item.id !== editingData?.id,
    );

    if (perusahaanSudahAda) {
      window.alert(
        "Nama perusahaan tersebut sudah terdaftar.",
      );

      return;
    }

    if (editingData) {
      setData((previousData) =>
        previousData.map((item) =>
          item.id === editingData.id
            ? {
                ...item,
                namaPemilik,
                namaPerusahaan,
                lokasi,
                alamatPemilik,
                nomorTelepon,
                kapasitas,
                sisaCheckIn,
              }
            : item,
        ),
      );
    } else {
      const dataBaru: TenanceData = {
        id: Date.now(),
        idTenance:
          generateKodeTenance(data),
        namaPemilik,
        namaPerusahaan,
        lokasi,
        alamatPemilik,
        nomorTelepon,
        kapasitas,
        sisaCheckIn,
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
      `Hapus data tenance "${
        selectedData?.namaPerusahaan ?? ""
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

  const startNumber =
    (currentPage - 1) * dataPerPage;

  const previewKode = editingData
    ? editingData.idTenance
    : generateKodeTenance(data);

  const previewKapasitas = Math.max(
    0,
    Number(form.kapasitas) || 0,
  );

  const previewSisa = Math.max(
    0,
    Number(form.sisaCheckIn) || 0,
  );

  const previewTerpakai = Math.max(
    0,
    previewKapasitas - previewSisa,
  );

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <Navbar />

      <main className="ml-64 p-8">
        {/* Breadcrumb */}
        <p className="text-sm text-[#98A2B3]">
          Manajemen › Data Tenance
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Data Tenance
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
              Data Tenance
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
            <table className="w-full min-w-[1500px]">
              <thead className="bg-[#F9FAFB]">
                <tr>
                  {[
                    "No",
                    "ID Tenance",
                    "Nama Pemilik",
                    "Nama Perusahaan",
                    "Lokasi",
                    "Alamat Pemilik",
                    "No Telp",
                    "Kapasitas",
                    "Sisa Check In",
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
                          {item.idTenance}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.namaPemilik}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm font-medium text-[#344054]">
                          {item.namaPerusahaan}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.lokasi}
                        </td>

                        <td className="min-w-64 px-4 py-5 text-sm text-[#344054]">
                          {item.alamatPemilik}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.nomorTelepon}
                        </td>

                        <td className="px-4 py-5 text-sm text-[#344054]">
                          {item.kapasitas}
                        </td>

                        <td className="px-4 py-5">
                          <span
                            className={`
                              inline-flex
                              min-w-10
                              justify-center
                              rounded-full
                              px-2.5
                              py-1
                              text-xs
                              font-medium
                              ${
                                item.sisaCheckIn === 0
                                  ? "bg-[#FEF3F2] text-[#B42318]"
                                  : item.sisaCheckIn <=
                                      item.kapasitas *
                                        0.25
                                    ? "bg-[#FFF6ED] text-[#C4320A]"
                                    : "bg-[#ECFDF3] text-[#027A48]"
                              }
                            `}
                          >
                            {item.sisaCheckIn}
                          </span>
                        </td>

                        <td className="px-4 py-5">
                          <div className="flex items-center justify-center gap-4">
                            <button
                              type="button"
                              title="Edit tenance"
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
                              title="Hapus tenance"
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
                      colSpan={10}
                      className="
                        px-4
                        py-16
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Tidak ada data tersedia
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
                    ? "Edit Data Tenance"
                    : "Tambah Data Tenance"}
                </h2>

                <p className="mt-1 text-sm text-[#98A2B3]">
                  ID tenance dibuat otomatis oleh sistem.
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
                    ID Tenance
                  </p>

                  <p className="mt-1 font-semibold text-[#026AA2]">
                    {previewKode}
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Nama Pemilik
                  </label>

                  <input
                    type="text"
                    value={form.namaPemilik}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        namaPemilik:
                          event.target.value,
                      }))
                    }
                    placeholder="Masukkan nama pemilik"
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
                    Nama Perusahaan
                  </label>

                  <input
                    type="text"
                    value={form.namaPerusahaan}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        namaPerusahaan:
                          event.target.value,
                      }))
                    }
                    placeholder="Masukkan nama perusahaan"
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
                    Lokasi
                  </label>

                  <select
                    value={form.lokasi}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        lokasi: event.target.value,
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
                    {lokasiOptions.map(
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

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Nomor Telepon
                  </label>

                  <input
                    type="tel"
                    value={form.nomorTelepon}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        nomorTelepon:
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

                <div className="col-span-2">
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Alamat Pemilik
                  </label>

                  <textarea
                    rows={3}
                    value={form.alamatPemilik}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        alamatPemilik:
                          event.target.value,
                      }))
                    }
                    placeholder="Masukkan alamat pemilik"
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
                    Kapasitas
                  </label>

                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={form.kapasitas}
                    onChange={(event) =>
                      handleKapasitasChange(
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
                      focus:ring-2
                      focus:ring-[#0EA5E9]/10
                    "
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Sisa Check In
                  </label>

                  <input
                    type="number"
                    min="0"
                    max={
                      form.kapasitas ||
                      undefined
                    }
                    step="1"
                    value={form.sisaCheckIn}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        sisaCheckIn:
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
                      focus:ring-2
                      focus:ring-[#0EA5E9]/10
                    "
                  />
                </div>

                {/* Preview kapasitas */}
                <div className="col-span-2 rounded-xl bg-[#F9FAFB] p-4">
                  <p className="text-xs text-[#667085]">
                    Ringkasan kapasitas
                  </p>

                  <div className="mt-3 grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-[#98A2B3]">
                        Kapasitas
                      </p>

                      <p className="mt-1 font-semibold text-[#344054]">
                        {previewKapasitas}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#98A2B3]">
                        Terpakai
                      </p>

                      <p className="mt-1 font-semibold text-[#C4320A]">
                        {previewTerpakai}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#98A2B3]">
                        Tersisa
                      </p>

                      <p className="mt-1 font-semibold text-[#027A48]">
                        {previewSisa}
                      </p>
                    </div>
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
                    : "Tambah Tenance"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}