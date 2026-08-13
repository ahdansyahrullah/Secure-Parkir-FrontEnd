import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Printer,
  Search,
  X,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";


type StatusPembayaran =
  | "PAID"
  | "PENDING"
  | "FAILED"
  | "EXPIRED";

type MetodePembayaran =
  | "QRIS"
  | "VIRTUAL ACCOUNT"
  | "E-WALLET"
  | "CREDIT CARD";

type PembayaranOnlineData = {
  id: number;
  kodeTransaksi: string;
  tanggalTransaksi: string;
  namaPelanggan: string;
  nomorPolisi: string;

  jumlahBulan: number;
  tanggalExpired: string;

  metodePembayaran: MetodePembayaran;
  channel: string;
  nominal: number;
  biayaAdmin: number;
  totalBayar: number;
  status: StatusPembayaran;
  referenceNumber: string;
};

const initialData: PembayaranOnlineData[] = [
  {
    id: 1,
    kodeTransaksi: "PAY-PPS-260807-000001",
    tanggalTransaksi: "2026-08-07T08:25:00",
    namaPelanggan: "Budi Santoso",
    nomorPolisi: "B 1234 ABC",

    jumlahBulan: 3,
    tanggalExpired: "2026-09-07",

    metodePembayaran: "QRIS",
    channel: "QRIS",
    nominal: 10000,
    biayaAdmin: 0,
    totalBayar: 10000,
    status: "PAID",
    referenceNumber: "QRIS260807001",
  },
  {
    id: 2,
    kodeTransaksi: "PAY-PPS-260807-000002",
    tanggalTransaksi: "2026-08-07T09:10:00",
    namaPelanggan: "Sari Dewi",
    nomorPolisi: "B 5678 DEF",

    jumlahBulan:1,
    tanggalExpired: "2026-11-07",

    metodePembayaran: "VIRTUAL ACCOUNT",
    channel: "BCA VA",
    nominal: 15000,
    biayaAdmin: 1000,
    totalBayar: 16000,
    status: "PENDING",
    referenceNumber: "BCA260807002",
  },
  {
    id: 3,
    kodeTransaksi: "PAY-PPS-260807-000003",
    tanggalTransaksi: "2026-08-07T10:15:00",
    namaPelanggan: "Ahmad Fauzi",
    nomorPolisi: "B 9999 XYZ",

    jumlahBulan: 6,
    tanggalExpired: "2027-02-07",

    metodePembayaran: "E-WALLET",
    channel: "GoPay",
    nominal: 12000,
    biayaAdmin: 500,
    totalBayar: 12500,
    status: "PAID",
    referenceNumber: "GP260807003",
  },
];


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


const getFirstDayOfMonth = (): string => {
  const date = new Date();

  date.setDate(1);

  const timezoneOffset =
    date.getTimezoneOffset() * 60_000;

  return new Date(
    date.getTime() - timezoneOffset,
  )
    .toISOString()
    .slice(0, 10);
};


const formatRupiah = (
  value: number,
): string => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
};


const formatTanggal = (
  value: string,
): string => {
  return new Date(value).toLocaleString(
    "id-ID",
    {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    },
  );
};

const hitungTotalBayar = (
  nominal: number,
  jumlahBulan: number,
  biayaAdmin: number,
): number => {
  return nominal * jumlahBulan + biayaAdmin;
};

export default function PembayaranOnline() {
  const [data] =
    useState<PembayaranOnlineData[]>(
      initialData,
    );

  const [search, setSearch] =
    useState("");

  const [tanggalAwal, setTanggalAwal] =
    useState(getFirstDayOfMonth());

  const [tanggalAkhir, setTanggalAkhir] =
    useState(getToday());

  const [
    appliedTanggalAwal,
    setAppliedTanggalAwal,
  ] = useState(getFirstDayOfMonth());

  const [
    appliedTanggalAkhir,
    setAppliedTanggalAkhir,
  ] = useState(getToday());

  const [statusFilter, setStatusFilter] =
    useState("SEMUA");

  const [
    appliedStatusFilter,
    setAppliedStatusFilter,
  ] = useState("SEMUA");

  const [metodeFilter, setMetodeFilter] =
    useState("SEMUA");

  const [
    appliedMetodeFilter,
    setAppliedMetodeFilter,
  ] = useState("SEMUA");

  const [pageSize, setPageSize] =
    useState(10);

  const [currentPage, setCurrentPage] =
    useState(1);

  const [
    selectedTransaction,
    setSelectedTransaction,
  ] =
    useState<PembayaranOnlineData | null>(
      null,
    );


  const filteredData = useMemo(() => {
    const keyword = search
      .trim()
      .toLowerCase();

    return data.filter((item) => {
      const tanggal =
        item.tanggalTransaksi.slice(
          0,
          10,
        );

      const matchesTanggal =
        tanggal >= appliedTanggalAwal &&
        tanggal <= appliedTanggalAkhir;

      const matchesStatus =
        appliedStatusFilter ===
          "SEMUA" ||
        item.status ===
          appliedStatusFilter;

      const matchesMetode =
        appliedMetodeFilter ===
          "SEMUA" ||
        item.metodePembayaran ===
          appliedMetodeFilter;

      const matchesSearch =
        !keyword ||
        [
          item.kodeTransaksi,
          item.namaPelanggan,
          item.nomorPolisi,
          item.metodePembayaran,
          item.channel,
          item.status,
          item.referenceNumber,
        ].some((value) =>
          value
            .toLowerCase()
            .includes(keyword),
        );

      return (
        matchesTanggal &&
        matchesStatus &&
        matchesMetode &&
        matchesSearch
      );
    });
  }, [
    data,
    search,
    appliedTanggalAwal,
    appliedTanggalAkhir,
    appliedStatusFilter,
    appliedMetodeFilter,
  ]);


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
  }, [
    search,
    appliedTanggalAwal,
    appliedTanggalAkhir,
    appliedStatusFilter,
    appliedMetodeFilter,
    pageSize,
  ]);


  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);


  const totalPendapatan = useMemo(
  () =>
    filteredData
      .filter(
        (item) =>
          item.status === "PAID",
      )
      .reduce(
        (total, item) =>
          total +
          hitungTotalBayar(
            item.nominal,
            item.jumlahBulan,
            item.biayaAdmin,
          ),
        0,
      ),
  [filteredData],
);

  const transaksiBerhasil =
    filteredData.filter(
      (item) =>
        item.status === "PAID",
    ).length;


  const transaksiPending =
    filteredData.filter(
      (item) =>
        item.status === "PENDING",
    ).length;


  const transaksiGagal =
    filteredData.filter(
      (item) =>
        item.status === "FAILED" ||
        item.status === "EXPIRED",
    ).length;


  const handleFilter = () => {
    if (
      tanggalAwal &&
      tanggalAkhir &&
      tanggalAwal > tanggalAkhir
    ) {
      window.alert(
        "Tanggal awal tidak boleh melebihi tanggal akhir.",
      );

      return;
    }

    setAppliedTanggalAwal(
      tanggalAwal,
    );

    setAppliedTanggalAkhir(
      tanggalAkhir,
    );

    setAppliedStatusFilter(
      statusFilter,
    );

    setAppliedMetodeFilter(
      metodeFilter,
    );
  };


  const handlePrint = () => {
    window.print();
  };


  const handleExport = () => {
    const headers = [
  "No",
  "Kode Transaksi",
  "Tanggal Transaksi",
  "Nama Pelanggan",
  "No Polisi",
  "Jumlah Bulan",
  "Tanggal Expired",
  "Metode Pembayaran",
  "Channel",
  "Nominal",
  "Biaya Admin",
  "Total Bayar",
  "Status",
  "Reference Number",
];

    const rows = filteredData.map(
  (item, index) => [
    index + 1,
    item.kodeTransaksi,
    item.tanggalTransaksi,
    item.namaPelanggan,
    item.nomorPolisi,

    item.jumlahBulan,
    item.tanggalExpired,

    item.metodePembayaran,
    item.channel,
    item.nominal,
    item.biayaAdmin,

    hitungTotalBayar(
      item.nominal,
      item.jumlahBulan,
      item.biayaAdmin,
    ),

    item.status,
    item.referenceNumber,
  ],
);
    const escapeCSV = (
      value: string | number,
    ) =>
      `"${String(value).replace(
        /"/g,
        '""',
      )}"`;

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map(escapeCSV)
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
      "pembayaran-online.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };


  const startNumber =
    (currentPage - 1) * pageSize;


  const getStatusClass = (
    status: StatusPembayaran,
  ) => {
    switch (status) {
      case "PAID":
        return "bg-[#ECFDF3] text-[#027A48]";

      case "PENDING":
        return "bg-[#FFFAEB] text-[#B54708]";

      case "FAILED":
        return "bg-[#FEF3F2] text-[#B42318]";

      case "EXPIRED":
        return "bg-[#F2F4F7] text-[#475467]";

      default:
        return "";
    }
  };


  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <Navbar />

      <main className="ml-64 p-8">
        {/* Breadcrumb */}
        <p className="text-sm text-[#98A2B3]">
          Data Transaksi › Pembayaran
          Online
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Pembayaran Online
        </h1>

        {/* Filter */}
        <section
          className="
            mt-6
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
                text-[#344054]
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
                text-[#344054]
                outline-none
                focus:border-[#0EA5E9]
              "
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-[#667085]">
              Status
            </label>

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(
                  event.target.value,
                )
              }
              className="
                min-w-36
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
              "
            >
              <option value="SEMUA">
                Semua Status
              </option>

              <option value="PAID">
                Paid
              </option>

              <option value="PENDING">
                Pending
              </option>

              <option value="FAILED">
                Failed
              </option>

              <option value="EXPIRED">
                Expired
              </option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-[#667085]">
              Metode Pembayaran
            </label>

            <select
              value={metodeFilter}
              onChange={(event) =>
                setMetodeFilter(
                  event.target.value,
                )
              }
              className="
                min-w-48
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
              "
            >
              <option value="SEMUA">
                Semua Metode
              </option>

              <option value="QRIS">
                QRIS
              </option>

              <option value="VIRTUAL ACCOUNT">
                Virtual Account
              </option>

              <option value="E-WALLET">
                E-Wallet
              </option>

              <option value="CREDIT CARD">
                Credit Card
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
              transition
              hover:bg-[#0284C7]
            "
          >
            Tampil Data
          </button>
        </section>

        {/* Summary */}
        <div className="mt-5 grid grid-cols-4 gap-4">
          <div className="rounded-xl border border-[#EAECF0] bg-white p-4">
            <p className="text-xs text-[#667085]">
              Total Pendapatan
            </p>

            <p className="mt-2 text-xl font-bold text-[#101828]">
              {formatRupiah(
                totalPendapatan,
              )}
            </p>
          </div>

          <div className="rounded-xl bg-[#ECFDF3] p-4">
            <p className="text-xs text-[#027A48]">
              Transaksi Berhasil
            </p>

            <p className="mt-2 text-xl font-bold text-[#027A48]">
              {transaksiBerhasil}
            </p>
          </div>

          <div className="rounded-xl bg-[#FFFAEB] p-4">
            <p className="text-xs text-[#B54708]">
              Pending
            </p>

            <p className="mt-2 text-xl font-bold text-[#B54708]">
              {transaksiPending}
            </p>
          </div>

          <div className="rounded-xl bg-[#FEF3F2] p-4">
            <p className="text-xs text-[#B42318]">
              Gagal / Expired
            </p>

            <p className="mt-2 text-xl font-bold text-[#B42318]">
              {transaksiGagal}
            </p>
          </div>
        </div>

        {/* Table Card */}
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
          {/* Header */}
          <div
            className="
              flex
              items-center
              justify-between
              border-b
              border-[#EAECF0]
              px-5
              py-5
            "
          >
            <h2 className="font-semibold text-[#101828]">
              Data Pembayaran Online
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
            </div>
          </div>

          {/* Search */}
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
                    Number(
                      event.target.value,
                    ),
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
                  outline-none
                "
              >
                <option value={10}>
                  10
                </option>

                <option value={25}>
                  25
                </option>

                <option value={50}>
                  50
                </option>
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
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1750px]">
              <thead className="bg-[#F9FAFB]">
                <tr>
                  {[
                    "No",
                    "Kode Transaksi",
                    "Tanggal",
                    "Nama Pelanggan",
                    "No Polisi",
                    "Jumlah Bulan",
                    "Tgl Expired",
                    "Metode",
                    "Channel",
                    "Nominal",
                    "Biaya Admin",
                    "Total Bayar",
                    "Status",
                    "Reference",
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
                {paginatedData.length >
                0 ? (
                  paginatedData.map(
                    (item, index) => (
                      <tr
                        key={item.id}
                        className="
                          border-b
                          border-[#F2F4F7]
                          transition
                          hover:bg-[#F9FAFB]
                        "
                      >
                        <td className="px-4 py-5 text-sm text-[#98A2B3]">
                          {startNumber +
                            index +
                            1}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm font-medium text-[#344054]">
                          {
                            item.kodeTransaksi
                          }
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {formatTanggal(
                            item.tanggalTransaksi,
                          )}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {
                            item.namaPelanggan
                          }
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm font-medium text-[#344054]">
                        {item.nomorPolisi}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                        {item.jumlahBulan}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                        {item.tanggalExpired}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                        {item.metodePembayaran}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.channel}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {formatRupiah(
                            item.nominal,
                          )}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {formatRupiah(
                            item.biayaAdmin,
                          )}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm font-semibold text-[#101828]">
                            {formatRupiah(
                                hitungTotalBayar(
                                item.nominal,
                                item.jumlahBulan,
                                item.biayaAdmin,
                                ),
                            )}
                        </td>

                        <td className="px-4 py-5">
                          <span
                            className={`
                              inline-flex
                              rounded-full
                              px-2.5
                              py-1
                              text-xs
                              font-semibold
                              ${getStatusClass(
                                item.status,
                              )}
                            `}
                          >
                            {item.status}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#667085]">
                          {
                            item.referenceNumber
                          }
                        </td>

                        <td className="px-4 py-5">
                          <div className="flex justify-center">
                            <button
                              type="button"
                              title="Lihat detail"
                              onClick={() =>
                                setSelectedTransaction(
                                  item,
                                )
                              }
                              className="
                                text-[#0EA5E9]
                                transition
                                hover:text-[#0284C7]
                              "
                            >
                              <Eye
                                size={18}
                              />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ),
                  )
                ) : (
                  <tr>
                    <td
                      colSpan={15}
                      className="
                        px-4
                        py-16
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Tidak ada data pembayaran
                      online tersedia.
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
              border-[#EAECF0]
              px-5
              py-4
            "
          >
            <p className="text-sm text-[#98A2B3]">
              Halaman {currentPage} dari{" "}
              {totalPages}
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={
                  currentPage === 1
                }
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
                  disabled:opacity-40
                "
              >
                <ChevronLeft
                  size={16}
                />
              </button>

              <div className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-[#0EA5E9] px-3 text-sm font-medium text-white">
                {currentPage}
              </div>

              <button
                type="button"
                disabled={
                  currentPage ===
                  totalPages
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
                  disabled:opacity-40
                "
              >
                <ChevronRight
                  size={16}
                />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Detail Modal */}
      {selectedTransaction && (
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
          <div className="w-full max-w-xl rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#EAECF0] px-6 py-5">
              <div>
                <h2 className="text-lg font-semibold text-[#101828]">
                  Detail Pembayaran
                </h2>

                <p className="mt-1 text-sm text-[#98A2B3]">
                  {
                    selectedTransaction.kodeTransaksi
                  }
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedTransaction(
                    null,
                  )
                }
                className="rounded-lg p-2 text-[#667085] hover:bg-[#F2F4F7]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex justify-between">
                <span className="text-sm text-[#667085]">
                  Status
                </span>

                <span
                  className={`
                    rounded-full
                    px-2.5
                    py-1
                    text-xs
                    font-semibold
                    ${getStatusClass(
                      selectedTransaction.status,
                    )}
                  `}
                >
                  {
                    selectedTransaction.status
                  }
                </span>
              </div>

              {[
                    [
                        "Tanggal",
                        formatTanggal(
                        selectedTransaction.tanggalTransaksi,
                        ),
                    ],
                    [
                        "Nama Pelanggan",
                        selectedTransaction.namaPelanggan,
                    ],
                    [
                        "No Polisi",
                        selectedTransaction.nomorPolisi,
                    ],
                    [
                        "Jumlah Bulan",
                        `${selectedTransaction.jumlahBulan} Bulan`,
                    ],
                    [
                        "Tanggal Expired",
                        selectedTransaction.tanggalExpired,
                    ],
                    [
                        "Metode Pembayaran",
                        selectedTransaction.metodePembayaran,
                    ],
                    [
                        "Channel",
                        selectedTransaction.channel,
                    ],
                    [
                        "Reference",
                        selectedTransaction.referenceNumber,
                    ],
                    ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-6"
                >
                  <span className="text-sm text-[#667085]">
                    {label}
                  </span>

                  <span className="text-right text-sm font-medium text-[#344054]">
                    {value}
                  </span>
                </div>
              ))}

              <div className="border-t border-[#EAECF0] pt-4">
                <div className="flex justify-between">
                  <span className="text-sm text-[#667085]">
                    Nominal
                  </span>

                  <span className="text-sm text-[#344054]">
                    {formatRupiah(
                      selectedTransaction.nominal,
                    )}
                  </span>
                </div>

                <div className="mt-3 flex justify-between">
                  <span className="text-sm text-[#667085]">
                    Biaya Admin
                  </span>

                  <span className="text-sm text-[#344054]">
                    {formatRupiah(
                      selectedTransaction.biayaAdmin,
                    )}
                  </span>
                </div>

                <div className="mt-4 flex justify-between">
                  <span className="font-semibold text-[#101828]">
                    Total Bayar
                  </span>

                  <span className="text-lg font-bold text-[#0EA5E9]">
                    {formatRupiah(
                        hitungTotalBayar(
                            selectedTransaction.nominal,
                            selectedTransaction.jumlahBulan,
                            selectedTransaction.biayaAdmin,
                        ),
                            )}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-end border-t border-[#EAECF0] px-6 py-4">
              <button
                type="button"
                onClick={() =>
                  setSelectedTransaction(
                    null,
                  )
                }
                className="rounded-lg bg-[#0EA5E9] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0284C7]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}