import {
  type FormEvent,
  useMemo,
  useState,
} from "react";

import {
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

type TabType =
  | "langganan"
  | "penjualan-kartu"
  | "ganti-nopol";

type JenisLangganan =
  | "Motor Langganan"
  | "Mobil Langganan"
  | "Bus Langganan";

type DataLangganan = {
  id: number;
  lokasiParkir: string;
  tanggalTransaksi: string;
  noPolisi: string;
  noKartu: string;
  namaPelanggan: string;
  jenisLangganan: JenisLangganan;
  jumlahBulan: number;
  harga: number;
  totalBayar: number;
  tanggalMulai: string;
  tanggalExpired: string;
};

type FormLangganan = {
  lokasiParkir: string;
  tanggalTransaksi: string;
  noPolisi: string;
  noKartu: string;
  namaPelanggan: string;
  jenisLangganan: JenisLangganan;
  jumlahBulan: string;
  harga: string;
  tanggalMulai: string;
};

const initialData: DataLangganan[] = [
  {
    id: 1,
    lokasiParkir: "PPS Jakarta",
    tanggalTransaksi: "2025-06-09",
    noPolisi: "B 1234 ABC",
    noKartu: "CARD-0001",
    namaPelanggan: "Budi Santoso",
    jenisLangganan: "Motor Langganan",
    jumlahBulan: 1,
    harga: 50000,
    totalBayar: 50000,
    tanggalMulai: "2025-06-09",
    tanggalExpired: "2025-07-09",
  },
  {
    id: 2,
    lokasiParkir: "PPS Jakarta",
    tanggalTransaksi: "2025-06-09",
    noPolisi: "B 5678 DEF",
    noKartu: "CARD-0002",
    namaPelanggan: "Sari Dewi",
    jenisLangganan: "Mobil Langganan",
    jumlahBulan: 1,
    harga: 150000,
    totalBayar: 150000,
    tanggalMulai: "2025-06-09",
    tanggalExpired: "2025-07-09",
  },
];

const today = new Date().toISOString().slice(0, 10);

const initialForm: FormLangganan = {
  lokasiParkir: "PPS Jakarta",
  tanggalTransaksi: today,
  noPolisi: "",
  noKartu: "",
  namaPelanggan: "",
  jenisLangganan: "Motor Langganan",
  jumlahBulan: "1",
  harga: "50000",
  tanggalMulai: today,
};

const addMonths = (
  dateValue: string,
  months: number,
): string => {
  const date = new Date(`${dateValue}T00:00:00`);

  date.setMonth(date.getMonth() + months);

  return date.toISOString().slice(0, 10);
};

const formatRupiah = (value: number) => {
  return new Intl.NumberFormat("id-ID").format(value);
};

export default function PendapatanLainnya() {
  const [activeTab, setActiveTab] =
    useState<TabType>("langganan");

  const [data, setData] =
    useState<DataLangganan[]>(initialData);

  const [search, setSearch] =
    useState("");

  const [tanggalAwal, setTanggalAwal] =
    useState("2025-06-01");

  const [tanggalAkhir, setTanggalAkhir] =
    useState("2025-06-09");

  const [lokasiFilter, setLokasiFilter] =
    useState("Semua Lokasi");

  const [appliedAwal, setAppliedAwal] =
    useState("2025-06-01");

  const [appliedAkhir, setAppliedAkhir] =
    useState("2025-06-09");

  const [appliedLokasi, setAppliedLokasi] =
    useState("Semua Lokasi");

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [editingData, setEditingData] =
    useState<DataLangganan | null>(null);

  const [form, setForm] =
    useState<FormLangganan>(initialForm);

  const filteredData = useMemo(() => {
    const keyword =
      search.trim().toLowerCase();

    return data.filter((item) => {
      const sesuaiTanggal =
        item.tanggalTransaksi >= appliedAwal &&
        item.tanggalTransaksi <= appliedAkhir;

      const sesuaiLokasi =
        appliedLokasi === "Semua Lokasi" ||
        item.lokasiParkir === appliedLokasi;

      const sesuaiPencarian =
        !keyword ||
        [
          item.lokasiParkir,
          item.tanggalTransaksi,
          item.noPolisi,
          item.noKartu,
          item.namaPelanggan,
          item.jenisLangganan,
        ].some((value) =>
          value
            .toLowerCase()
            .includes(keyword),
        );

      return (
        sesuaiTanggal &&
        sesuaiLokasi &&
        sesuaiPencarian
      );
    });
  }, [
    data,
    search,
    appliedAwal,
    appliedAkhir,
    appliedLokasi,
  ]);

  const totalMotor = useMemo(
    () =>
      filteredData.filter(
        (item) =>
          item.jenisLangganan ===
          "Motor Langganan",
      ),
    [filteredData],
  );

  const totalMobil = useMemo(
    () =>
      filteredData.filter(
        (item) =>
          item.jenisLangganan ===
          "Mobil Langganan",
      ),
    [filteredData],
  );

  const totalBus = useMemo(
    () =>
      filteredData.filter(
        (item) =>
          item.jenisLangganan ===
          "Bus Langganan",
      ),
    [filteredData],
  );

  const grandTotal = filteredData.reduce(
    (total, item) =>
      total + item.totalBayar,
    0,
  );

  const handleFilter = () => {
    if (
      tanggalAwal &&
      tanggalAkhir &&
      tanggalAwal > tanggalAkhir
    ) {
      window.alert(
        "Tanggal awal tidak boleh lebih besar dari tanggal akhir.",
      );

      return;
    }

    setAppliedAwal(tanggalAwal);
    setAppliedAkhir(tanggalAkhir);
    setAppliedLokasi(lokasiFilter);
  };

  const handleOpenAdd = () => {
    setEditingData(null);

    setForm({
      ...initialForm,
      tanggalTransaksi: today,
      tanggalMulai: today,
    });

    setIsModalOpen(true);
  };

  const handleOpenEdit = (
    item: DataLangganan,
  ) => {
    setEditingData(item);

    setForm({
      lokasiParkir: item.lokasiParkir,
      tanggalTransaksi:
        item.tanggalTransaksi,
      noPolisi: item.noPolisi,
      noKartu: item.noKartu,
      namaPelanggan:
        item.namaPelanggan,
      jenisLangganan:
        item.jenisLangganan,
      jumlahBulan: String(
        item.jumlahBulan,
      ),
      harga: String(item.harga),
      tanggalMulai:
        item.tanggalMulai,
    });

    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingData(null);
  };

  const handleJenisChange = (
    jenis: JenisLangganan,
  ) => {
    let harga = 0;

    if (jenis === "Motor Langganan") {
      harga = 50000;
    }

    if (jenis === "Mobil Langganan") {
      harga = 150000;
    }

    if (jenis === "Bus Langganan") {
      harga = 250000;
    }

    setForm((previous) => ({
      ...previous,
      jenisLangganan: jenis,
      harga: String(harga),
    }));
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const jumlahBulan =
      Number(form.jumlahBulan);

    const harga =
      Number(form.harga);

    if (
      !Number.isInteger(jumlahBulan) ||
      jumlahBulan < 1
    ) {
      window.alert(
        "Jumlah bulan minimal 1.",
      );

      return;
    }

    if (
      !Number.isFinite(harga) ||
      harga < 0
    ) {
      window.alert(
        "Harga tidak valid.",
      );

      return;
    }

    const tanggalExpired =
      addMonths(
        form.tanggalMulai,
        jumlahBulan,
      );

    const totalBayar =
      harga * jumlahBulan;

    if (editingData) {
      setData((previous) =>
        previous.map((item) =>
          item.id === editingData.id
            ? {
                ...item,
                lokasiParkir:
                  form.lokasiParkir,
                tanggalTransaksi:
                  form.tanggalTransaksi,
                noPolisi:
                  form.noPolisi
                    .trim()
                    .toUpperCase(),
                noKartu:
                  form.noKartu
                    .trim()
                    .toUpperCase(),
                namaPelanggan:
                  form.namaPelanggan.trim(),
                jenisLangganan:
                  form.jenisLangganan,
                jumlahBulan,
                harga,
                totalBayar,
                tanggalMulai:
                  form.tanggalMulai,
                tanggalExpired,
              }
            : item,
        ),
      );
    } else {
      const newData: DataLangganan = {
        id: Date.now(),
        lokasiParkir:
          form.lokasiParkir,
        tanggalTransaksi:
          form.tanggalTransaksi,
        noPolisi:
          form.noPolisi
            .trim()
            .toUpperCase(),
        noKartu:
          form.noKartu
            .trim()
            .toUpperCase(),
        namaPelanggan:
          form.namaPelanggan.trim(),
        jenisLangganan:
          form.jenisLangganan,
        jumlahBulan,
        harga,
        totalBayar,
        tanggalMulai:
          form.tanggalMulai,
        tanggalExpired,
      };

      setData((previous) => [
        ...previous,
        newData,
      ]);
    }

    handleCloseModal();
  };

  const handleDelete = (
    id: number,
  ) => {
    const confirmed =
      window.confirm(
        "Hapus data langganan ini?",
      );

    if (!confirmed) {
      return;
    }

    setData((previous) =>
      previous.filter(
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
      "Lokasi Parkir",
      "Tanggal Transaksi",
      "No Polisi",
      "No Kartu",
      "Nama Pelanggan",
      "Jenis Langganan",
      "Jumlah Bulan",
      "Harga",
      "Total Bayar",
      "Tanggal Mulai",
      "Tanggal Expired",
    ];

    const rows = filteredData.map(
      (item, index) => [
        index + 1,
        item.lokasiParkir,
        item.tanggalTransaksi,
        item.noPolisi,
        item.noKartu,
        item.namaPelanggan,
        item.jenisLangganan,
        item.jumlahBulan,
        item.harga,
        item.totalBayar,
        item.tanggalMulai,
        item.tanggalExpired,
      ],
    );

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value).replace(
                /"/g,
                '""',
              )}"`,
          )
          .join(","),
      )
      .join("\n");

    const blob = new Blob(
      [`\uFEFF${csv}`],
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
      "pendapatan-lainnya.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <Navbar />

      <main className="ml-64 p-8">
        {/* Breadcrumb */}
        <p className="text-sm text-[#98A2B3]">
          Data Transaksi › Pendapatan Lainnya
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Pendapatan Lainnya
        </h1>

        {/* TAB */}
        <div
          className="
            mt-6
            flex
            gap-2
            rounded-2xl
            border
            border-[#EAECF0]
            bg-white
            p-2
          "
        >
          <button
            type="button"
            onClick={() =>
              setActiveTab("langganan")
            }
            className={`
              rounded-xl
              px-5
              py-3
              text-sm
              font-medium
              transition
              ${
                activeTab === "langganan"
                  ? "bg-[#0EA5E9] text-white"
                  : "text-[#667085] hover:bg-[#F2F4F7]"
              }
            `}
          >
            Data Langganan
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveTab(
                "penjualan-kartu",
              )
            }
            className={`
              rounded-xl
              px-5
              py-3
              text-sm
              font-medium
              transition
              ${
                activeTab ===
                "penjualan-kartu"
                  ? "bg-[#0EA5E9] text-white"
                  : "text-[#667085] hover:bg-[#F2F4F7]"
              }
            `}
          >
            Penjualan Kartu
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveTab("ganti-nopol")
            }
            className={`
              rounded-xl
              px-5
              py-3
              text-sm
              font-medium
              transition
              ${
                activeTab === "ganti-nopol"
                  ? "bg-[#0EA5E9] text-white"
                  : "text-[#667085] hover:bg-[#F2F4F7]"
              }
            `}
          >
            Biaya Ganti No Polisi
          </button>
        </div>

        {/* DATA LANGGANAN */}
        {activeTab === "langganan" && (
          <>
            {/* FILTER */}
            <section
              className="
                mt-5
                flex
                flex-wrap
                items-end
                gap-4
                rounded-2xl
                border
                border-[#EAECF0]
                bg-white
                p-5
              "
            >
              <div>
                <label className="mb-2 block text-xs font-medium text-[#667085]">
                  Tanggal Awal
                </label>

                <input
                  type="date"
                  value={tanggalAwal}
                  onChange={(event) =>
                    setTanggalAwal(
                      event.target.value,
                    )
                  }
                  className="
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
                <label className="mb-2 block text-xs font-medium text-[#667085]">
                  Tanggal Akhir
                </label>

                <input
                  type="date"
                  value={tanggalAkhir}
                  onChange={(event) =>
                    setTanggalAkhir(
                      event.target.value,
                    )
                  }
                  className="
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
                <label className="mb-2 block text-xs font-medium text-[#667085]">
                  Lokasi
                </label>

                <select
                  value={lokasiFilter}
                  onChange={(event) =>
                    setLokasiFilter(
                      event.target.value,
                    )
                  }
                  className="
                    min-w-44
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
                  <option>
                    Semua Lokasi
                  </option>

                  <option>
                    PPS Jakarta
                  </option>

                  <option>
                    PPS Bandung
                  </option>
                </select>
              </div>

              <button
                type="button"
                onClick={handleFilter}
                className="
                  rounded-lg
                  bg-[#0EA5E9]
                  px-5
                  py-2.5
                  text-sm
                  font-medium
                  text-white
                  hover:bg-[#0284C7]
                "
              >
                Tampil Data
              </button>
            </section>

            {/* CARD */}
            <section
              className="
                mt-5
                overflow-hidden
                rounded-2xl
                border
                border-[#EAECF0]
                bg-white
              "
            >
              {/* HEADER */}
              <div
                className="
                  flex
                  flex-wrap
                  items-center
                  justify-between
                  gap-3
                  border-b
                  border-[#EAECF0]
                  px-5
                  py-5
                "
              >
                <h2 className="font-semibold text-[#101828]">
                  Data Langganan
                </h2>

                <div className="flex gap-2">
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
                      px-4
                      py-2
                      text-sm
                      text-[#344054]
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
                      px-4
                      py-2
                      text-sm
                      text-[#344054]
                      hover:bg-[#F9FAFB]
                    "
                  >
                    <Download size={16} />
                    Excel
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenAdd}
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
                      hover:bg-[#0284C7]
                    "
                  >
                    <Plus size={16} />
                    Tambah Data
                  </button>
                </div>
              </div>

              {/* SEARCH */}
              <div
                className="
                  flex
                  items-center
                  justify-between
                  px-5
                  py-4
                "
              >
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
                      focus:border-[#0EA5E9]
                    "
                  />
                </div>

                <p className="text-sm text-[#98A2B3]">
                  {filteredData.length} data
                </p>
              </div>

              {/* TABLE */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1800px]">
                  <thead className="bg-[#F9FAFB]">
                    <tr>
                      {[
                        "No",
                        "Lokasi Parkir",
                        "Tanggal Transaksi",
                        "No Polisi",
                        "No Kartu",
                        "Nama Pelanggan",
                        "Jenis Langganan",
                        "Jumlah Bulan",
                        "Harga",
                        "Total Bayar",
                        "Tanggal Mulai",
                        "Tanggal Expired",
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
                    {filteredData.map(
                      (item, index) => (
                        <tr
                          key={item.id}
                          className="
                            border-b
                            border-[#F2F4F7]
                            hover:bg-[#F9FAFB]
                          "
                        >
                          <td className="px-4 py-5 text-sm text-[#98A2B3]">
                            {index + 1}
                          </td>

                          <td className="px-4 py-5 text-sm">
                            {item.lokasiParkir}
                          </td>

                          <td className="px-4 py-5 text-sm">
                            {item.tanggalTransaksi}
                          </td>

                          <td className="px-4 py-5 text-sm">
                            {item.noPolisi}
                          </td>

                          <td className="px-4 py-5 text-sm">
                            {item.noKartu}
                          </td>

                          <td className="px-4 py-5 text-sm">
                            {item.namaPelanggan}
                          </td>

                          <td className="px-4 py-5 text-sm">
                            {item.jenisLangganan}
                          </td>

                          <td className="px-4 py-5 text-sm">
                            {item.jumlahBulan}
                          </td>

                          <td className="px-4 py-5 text-sm">
                            {formatRupiah(
                              item.harga,
                            )}
                          </td>

                          <td className="px-4 py-5 text-sm font-medium">
                            {formatRupiah(
                              item.totalBayar,
                            )}
                          </td>

                          <td className="px-4 py-5 text-sm">
                            {item.tanggalMulai}
                          </td>

                          <td className="px-4 py-5 text-sm">
                            {item.tanggalExpired}
                          </td>

                          <td className="px-4 py-5">
                            <div className="flex justify-center gap-4">
                              <button
                                onClick={() =>
                                  handleOpenEdit(
                                    item,
                                  )
                                }
                                className="text-[#0EA5E9]"
                              >
                                <Pencil
                                  size={17}
                                />
                              </button>

                              <button
                                onClick={() =>
                                  handleDelete(
                                    item.id,
                                  )
                                }
                                className="text-[#F04438]"
                              >
                                <Trash2
                                  size={17}
                                />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>

              {/* TOTAL */}
              <div className="border-t border-[#EAECF0] bg-[#F9FAFB]">
                <div className="grid grid-cols-3 gap-4 px-5 py-4">
                  <div>
                    <p className="text-xs text-[#667085]">
                      Total Motor Langganan
                    </p>

                    <p className="mt-1 font-semibold">
                      {totalMotor.length} Unit
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#667085]">
                      Total Mobil Langganan
                    </p>

                    <p className="mt-1 font-semibold">
                      {totalMobil.length} Unit
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#667085]">
                      Total Bus Langganan
                    </p>

                    <p className="mt-1 font-semibold">
                      {totalBus.length} Unit
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#EAECF0] px-5 py-4">
                  <div className="flex justify-between">
                    <span className="font-semibold">
                      Grand Total
                    </span>

                    <span className="text-lg font-bold text-[#0EA5E9]">
                      Rp{" "}
                      {formatRupiah(
                        grandTotal,
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* TAB LAIN */}
        {activeTab !== "langganan" && (
          <div
            className="
              mt-5
              rounded-2xl
              border
              border-[#EAECF0]
              bg-white
              p-16
              text-center
              text-sm
              text-[#98A2B3]
            "
          >
            {activeTab ===
            "penjualan-kartu"
              ? "Halaman Penjualan Kartu"
              : "Halaman Biaya Ganti No Polisi"}
          </div>
        )}
      </main>

      {/* MODAL */}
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
            <div className="flex items-center justify-between border-b px-6 py-5">
              <div>
                <h2 className="text-lg font-semibold">
                  {editingData
                    ? "Edit Data Langganan"
                    : "Tambah Data Langganan"}
                </h2>

                <p className="mt-1 text-sm text-[#98A2B3]">
                  Masukkan data langganan
                  pelanggan.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-5 p-6">
                <div>
                  <label className="mb-2 block text-sm">
                    Lokasi Parkir
                  </label>

                  <select
                    value={
                      form.lokasiParkir
                    }
                    onChange={(event) =>
                      setForm(
                        (previous) => ({
                          ...previous,
                          lokasiParkir:
                            event.target
                              .value,
                        }),
                      )
                    }
                    className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2.5"
                  >
                    <option>
                      PPS Jakarta
                    </option>
                    <option>
                      PPS Bandung
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm">
                    Tanggal Transaksi
                  </label>

                  <input
                    type="date"
                    value={
                      form.tanggalTransaksi
                    }
                    onChange={(event) =>
                      setForm(
                        (previous) => ({
                          ...previous,
                          tanggalTransaksi:
                            event.target
                              .value,
                        }),
                      )
                    }
                    className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2.5"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm">
                    No Polisi
                  </label>

                  <input
                    value={form.noPolisi}
                    onChange={(event) =>
                      setForm(
                        (previous) => ({
                          ...previous,
                          noPolisi:
                            event.target
                              .value,
                        }),
                      )
                    }
                    className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2.5 uppercase"
                    placeholder="B 1234 ABC"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm">
                    No Kartu
                  </label>

                  <input
                    value={form.noKartu}
                    onChange={(event) =>
                      setForm(
                        (previous) => ({
                          ...previous,
                          noKartu:
                            event.target
                              .value,
                        }),
                      )
                    }
                    className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2.5"
                    placeholder="CARD-0001"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm">
                    Nama Pelanggan
                  </label>

                  <input
                    value={
                      form.namaPelanggan
                    }
                    onChange={(event) =>
                      setForm(
                        (previous) => ({
                          ...previous,
                          namaPelanggan:
                            event.target
                              .value,
                        }),
                      )
                    }
                    className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2.5"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm">
                    Jenis Langganan
                  </label>

                  <select
                    value={
                      form.jenisLangganan
                    }
                    onChange={(event) =>
                      handleJenisChange(
                        event.target
                          .value as JenisLangganan,
                      )
                    }
                    className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2.5"
                  >
                    <option value="Motor Langganan">
                      Motor Langganan
                    </option>

                    <option value="Mobil Langganan">
                      Mobil Langganan
                    </option>

                    <option value="Bus Langganan">
                      Bus Langganan
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm">
                    Jumlah Bulan
                  </label>

                  <input
                    type="number"
                    min="1"
                    value={
                      form.jumlahBulan
                    }
                    onChange={(event) =>
                      setForm(
                        (previous) => ({
                          ...previous,
                          jumlahBulan:
                            event.target
                              .value,
                        }),
                      )
                    }
                    className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2.5"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm">
                    Harga / Bulan
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={form.harga}
                    onChange={(event) =>
                      setForm(
                        (previous) => ({
                          ...previous,
                          harga:
                            event.target
                              .value,
                        }),
                      )
                    }
                    className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2.5"
                    required
                  />
                </div>

                <div className="col-span-2">
                  <label className="mb-2 block text-sm">
                    Tanggal Mulai
                  </label>

                  <input
                    type="date"
                    value={
                      form.tanggalMulai
                    }
                    onChange={(event) =>
                      setForm(
                        (previous) => ({
                          ...previous,
                          tanggalMulai:
                            event.target
                              .value,
                        }),
                      )
                    }
                    className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2.5"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t px-6 py-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="rounded-lg border px-4 py-2.5"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#0EA5E9] px-4 py-2.5 text-white"
                >
                  {editingData
                    ? "Simpan Perubahan"
                    : "Tambah Langganan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}