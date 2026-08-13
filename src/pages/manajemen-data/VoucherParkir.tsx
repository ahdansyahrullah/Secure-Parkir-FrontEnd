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

type VoucherData = {
  id: number;
  kodeVoucher: string;
  totalVoucher: number;
  terpakai: number;
  tanggal: string;
  keterangan: string;
};

type VoucherForm = {
  totalVoucher: string;
  terpakai: string;
  tanggal: string;
  keterangan: string;
};

const getToday = (): string => {
  const date = new Date();
  const timezoneOffset =
    date.getTimezoneOffset() * 60_000;

  return new Date(
    date.getTime() - timezoneOffset,
  )
    .toISOString()
    .slice(0, 10);
};

const initialData: VoucherData[] = [
  {
    id: 1,
    kodeVoucher: "VCH-PPS-000001",
    totalVoucher: 5,
    terpakai: 0,
    tanggal: "2024-03-05",
    keterangan: "xxxx",
  },
];

const initialForm: VoucherForm = {
  totalVoucher: "1",
  terpakai: "0",
  tanggal: getToday(),
  keterangan: "",
};

/**
 * Mengambil nomor urut dari kode:
 * VCH-PPS-000001 menjadi 1.
 */
const getNomorKodeVoucher = (
  kodeVoucher: string,
): number => {
  const bagianKode = kodeVoucher.split("-");

  const nomorTerakhir =
    bagianKode[bagianKode.length - 1];

  const nomor = Number(nomorTerakhir);

  return Number.isNaN(nomor) ? 0 : nomor;
};

/**
 * Membuat kode voucher otomatis.
 */
const generateKodeVoucher = (
  dataVoucher: VoucherData[],
): string => {
  const nomorTerbesar =
    dataVoucher.length > 0
      ? Math.max(
          ...dataVoucher.map((item) =>
            getNomorKodeVoucher(
              item.kodeVoucher,
            ),
          ),
        )
      : 0;

  const nomorBerikutnya = String(
    nomorTerbesar + 1,
  ).padStart(6, "0");

  return `VCH-PPS-${nomorBerikutnya}`;
};

const getBelumTerpakai = (
  item: VoucherData,
): number => {
  return Math.max(
    0,
    item.totalVoucher - item.terpakai,
  );
};

export default function VoucherParkir() {
  const [data, setData] =
    useState<VoucherData[]>(initialData);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [editingData, setEditingData] =
    useState<VoucherData | null>(null);

  const [form, setForm] =
    useState<VoucherForm>(initialForm);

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
        item.kodeVoucher,
        item.totalVoucher,
        item.terpakai,
        getBelumTerpakai(item),
        item.tanggal,
        item.keterangan,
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

    setForm({
      ...initialForm,
      tanggal: getToday(),
    });

    setIsModalOpen(true);
  };

  const handleOpenEditModal = (
    item: VoucherData,
  ) => {
    setEditingData(item);

    setForm({
      totalVoucher: String(
        item.totalVoucher,
      ),
      terpakai: String(item.terpakai),
      tanggal: item.tanggal,
      keterangan: item.keterangan,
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

    const totalVoucher = Number(
      form.totalVoucher,
    );

    const terpakai = Number(form.terpakai);

    const keterangan =
      form.keterangan.trim();

    if (
      !Number.isInteger(totalVoucher) ||
      totalVoucher < 1
    ) {
      window.alert(
        "Total voucher harus berupa angka minimal 1.",
      );

      return;
    }

    if (
      !Number.isInteger(terpakai) ||
      terpakai < 0
    ) {
      window.alert(
        "Jumlah voucher terpakai tidak boleh negatif.",
      );

      return;
    }

    if (terpakai > totalVoucher) {
      window.alert(
        "Jumlah voucher terpakai tidak boleh melebihi total voucher.",
      );

      return;
    }

    if (!form.tanggal) {
      window.alert(
        "Tanggal voucher harus diisi.",
      );

      return;
    }

    if (!keterangan) {
      window.alert(
        "Keterangan voucher harus diisi.",
      );

      return;
    }

    if (editingData) {
      setData((previousData) =>
        previousData.map((item) =>
          item.id === editingData.id
            ? {
                ...item,
                totalVoucher,
                terpakai,
                tanggal: form.tanggal,
                keterangan,
              }
            : item,
        ),
      );
    } else {
      const dataBaru: VoucherData = {
        id: Date.now(),
        kodeVoucher:
          generateKodeVoucher(data),
        totalVoucher,
        terpakai,
        tanggal: form.tanggal,
        keterangan,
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
      `Hapus voucher "${
        selectedData?.kodeVoucher ?? ""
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
      "Kode Voucher",
      "Total Voucher",
      "Terpakai",
      "Belum Terpakai",
      "Tanggal",
      "Keterangan",
    ];

    const rows = filteredData.map(
      (item, index) => [
        index + 1,
        item.kodeVoucher,
        item.totalVoucher,
        item.terpakai,
        getBelumTerpakai(item),
        item.tanggal,
        item.keterangan,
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
      "data-voucher-parkir.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const startNumber =
    (currentPage - 1) * dataPerPage;

  const previewKode = editingData
    ? editingData.kodeVoucher
    : generateKodeVoucher(data);

  const previewTotal = Math.max(
    0,
    Number(form.totalVoucher) || 0,
  );

  const previewTerpakai = Math.max(
    0,
    Number(form.terpakai) || 0,
  );

  const previewBelumTerpakai = Math.max(
    0,
    previewTotal - previewTerpakai,
  );

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <Navbar />

      <main className="ml-64 p-8">
        {/* Breadcrumb */}
        <p className="text-sm text-[#98A2B3]">
          Manajemen › Voucher Parkir
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Voucher Parkir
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
              Voucher Parkir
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
            <table className="w-full min-w-[1050px]">
              <thead className="bg-[#F9FAFB]">
                <tr>
                  <th className="w-16 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    No
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Kode Voucher — Total
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Terpakai
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Belum Terpakai
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Tanggal
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Keterangan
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

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          <span className="font-medium">
                            {item.kodeVoucher}
                          </span>

                          <span className="mx-2 text-[#98A2B3]">
                            —
                          </span>

                          <span>
                            {item.totalVoucher} Voucher
                          </span>
                        </td>

                        <td className="px-4 py-5">
                          <span
                            className="
                              inline-flex
                              min-w-8
                              justify-center
                              rounded-full
                              bg-[#FFF6ED]
                              px-2.5
                              py-1
                              text-xs
                              font-medium
                              text-[#C4320A]
                            "
                          >
                            {item.terpakai}
                          </span>
                        </td>

                        <td className="px-4 py-5">
                          <span
                            className="
                              inline-flex
                              min-w-8
                              justify-center
                              rounded-full
                              bg-[#ECFDF3]
                              px-2.5
                              py-1
                              text-xs
                              font-medium
                              text-[#027A48]
                            "
                          >
                            {getBelumTerpakai(
                              item,
                            )}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.tanggal}
                        </td>

                        <td className="max-w-64 px-4 py-5 text-sm text-[#344054]">
                          <p className="truncate">
                            {item.keterangan}
                          </p>
                        </td>

                        <td className="px-4 py-5">
                          <div className="flex items-center justify-center gap-4">
                            <button
                              type="button"
                              title="Edit voucher"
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
                              title="Hapus voucher"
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
                      Data voucher parkir tidak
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
                    ? "Edit Voucher Parkir"
                    : "Tambah Voucher Parkir"}
                </h2>

                <p className="mt-1 text-sm text-[#98A2B3]">
                  Kode voucher dibuat otomatis
                  oleh sistem.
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
                {/* Preview kode */}
                <div className="rounded-xl bg-[#F0F9FF] px-4 py-3">
                  <p className="text-xs text-[#667085]">
                    Kode voucher
                  </p>

                  <p className="mt-1 font-semibold text-[#026AA2]">
                    {previewKode}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#344054]">
                      Total Voucher
                    </label>

                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={
                        form.totalVoucher
                      }
                      onChange={(event) =>
                        setForm(
                          (previous) => ({
                            ...previous,
                            totalVoucher:
                              event.target
                                .value,
                          }),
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
                      Terpakai
                    </label>

                    <input
                      type="number"
                      min="0"
                      max={
                        form.totalVoucher ||
                        undefined
                      }
                      step="1"
                      value={form.terpakai}
                      onChange={(event) =>
                        setForm(
                          (previous) => ({
                            ...previous,
                            terpakai:
                              event.target
                                .value,
                          }),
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
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Tanggal
                  </label>

                  <input
                    type="date"
                    value={form.tanggal}
                    onChange={(event) =>
                      setForm(
                        (previous) => ({
                          ...previous,
                          tanggal:
                            event.target.value,
                        }),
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
                    Keterangan
                  </label>

                  <textarea
                    rows={3}
                    value={form.keterangan}
                    onChange={(event) =>
                      setForm(
                        (previous) => ({
                          ...previous,
                          keterangan:
                            event.target.value,
                        }),
                      )
                    }
                    placeholder="Masukkan keterangan voucher"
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

                {/* Preview voucher */}
                <div className="rounded-xl bg-[#F9FAFB] p-4">
                  <p className="text-xs text-[#667085]">
                    Ringkasan voucher
                  </p>

                  <div className="mt-3 grid grid-cols-3 gap-3">
                    <div>
                      <p className="text-xs text-[#98A2B3]">
                        Total
                      </p>

                      <p className="mt-1 font-semibold text-[#344054]">
                        {previewTotal}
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
                        {previewBelumTerpakai}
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
                    : "Tambah Voucher"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}