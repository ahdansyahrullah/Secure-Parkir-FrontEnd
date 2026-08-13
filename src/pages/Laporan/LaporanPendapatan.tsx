import {
  useMemo,
  useState,
} from "react";

import {
  Download,
  Printer,
  TrendingUp,
  Users,
  Wallet,
  CircleDollarSign,
} from "lucide-react";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";


/* =====================================================
   TYPES
===================================================== */

type PendapatanBulanan = {
  id: number;
  bulan: string;
  bulanSingkat: string;
  bulanNumber: number;
  lokasi: string;
  casual: number;
  member: number;
  lainnya: number;
};


type CasualIncomeData = {
  id: number;
  jenisKendaraan: string;
  system: number;
  manual: number;
  mix: number;
  biayaTiketHilang: number;
  masalah: number;
};


type OtherIncomeData = {
  id: number;
  jenisKendaraan: string;

  langgananQty: number;
  langgananRp: number;

  voucherQty: number;
  voucherRp: number;

  valetQty: number;
  valetRp: number;

  kartuQty: number;
  kartuRp: number;

  dendaQty: number;
  dendaRp: number;
};


type ActiveTab =
  | "ringkasan"
  | "casual"
  | "lainnya";


/* =====================================================
   DATA BULANAN
===================================================== */

const initialData: PendapatanBulanan[] = [
  {
    id: 1,
    bulan: "Januari",
    bulanSingkat: "Jan",
    bulanNumber: 1,
    lokasi: "PPS Jakarta",
    casual: 18500000,
    member: 7200000,
    lainnya: 1500000,
  },
  {
    id: 2,
    bulan: "Februari",
    bulanSingkat: "Feb",
    bulanNumber: 2,
    lokasi: "PPS Jakarta",
    casual: 19200000,
    member: 7500000,
    lainnya: 1300000,
  },
  {
    id: 3,
    bulan: "Maret",
    bulanSingkat: "Mar",
    bulanNumber: 3,
    lokasi: "PPS Jakarta",
    casual: 21400000,
    member: 7900000,
    lainnya: 1800000,
  },
  {
    id: 4,
    bulan: "April",
    bulanSingkat: "Apr",
    bulanNumber: 4,
    lokasi: "PPS Jakarta",
    casual: 20300000,
    member: 8200000,
    lainnya: 1700000,
  },
  {
    id: 5,
    bulan: "Mei",
    bulanSingkat: "Mei",
    bulanNumber: 5,
    lokasi: "PPS Jakarta",
    casual: 22800000,
    member: 8500000,
    lainnya: 2100000,
  },
  {
    id: 6,
    bulan: "Juni",
    bulanSingkat: "Jun",
    bulanNumber: 6,
    lokasi: "PPS Jakarta",
    casual: 24200000,
    member: 9100000,
    lainnya: 2200000,
  },
  {
    id: 7,
    bulan: "Juli",
    bulanSingkat: "Jul",
    bulanNumber: 7,
    lokasi: "PPS Jakarta",
    casual: 25100000,
    member: 9500000,
    lainnya: 2000000,
  },
  {
    id: 8,
    bulan: "Agustus",
    bulanSingkat: "Agu",
    bulanNumber: 8,
    lokasi: "PPS Jakarta",
    casual: 27800000,
    member: 11200000,
    lainnya: 2300000,
  },
  {
    id: 9,
    bulan: "September",
    bulanSingkat: "Sep",
    bulanNumber: 9,
    lokasi: "PPS Jakarta",
    casual: 0,
    member: 0,
    lainnya: 0,
  },
  {
    id: 10,
    bulan: "Oktober",
    bulanSingkat: "Okt",
    bulanNumber: 10,
    lokasi: "PPS Jakarta",
    casual: 0,
    member: 0,
    lainnya: 0,
  },
  {
    id: 11,
    bulan: "November",
    bulanSingkat: "Nov",
    bulanNumber: 11,
    lokasi: "PPS Jakarta",
    casual: 0,
    member: 0,
    lainnya: 0,
  },
  {
    id: 12,
    bulan: "Desember",
    bulanSingkat: "Des",
    bulanNumber: 12,
    lokasi: "PPS Jakarta",
    casual: 0,
    member: 0,
    lainnya: 0,
  },
];


/* =====================================================
   DETAIL PENDAPATAN CASUAL
===================================================== */

const casualIncomeData: CasualIncomeData[] = [
  {
    id: 1,
    jenisKendaraan: "MOBIL",
    system: 8500000,
    manual: 1200000,
    mix: 500000,
    biayaTiketHilang: 100000,
    masalah: 150000,
  },
  {
    id: 2,
    jenisKendaraan: "MOBIL_INAP",
    system: 2100000,
    manual: 400000,
    mix: 100000,
    biayaTiketHilang: 0,
    masalah: 50000,
  },
  {
    id: 3,
    jenisKendaraan: "MOTOR",
    system: 4500000,
    manual: 850000,
    mix: 250000,
    biayaTiketHilang: 50000,
    masalah: 100000,
  },
  {
    id: 4,
    jenisKendaraan: "MOTOR_INAP",
    system: 1200000,
    manual: 250000,
    mix: 50000,
    biayaTiketHilang: 0,
    masalah: 0,
  },
  {
    id: 5,
    jenisKendaraan: "VALET",
    system: 1500000,
    manual: 200000,
    mix: 0,
    biayaTiketHilang: 0,
    masalah: 0,
  },
];


/* =====================================================
   DETAIL PENDAPATAN LAINNYA
===================================================== */

const otherIncomeData: OtherIncomeData[] = [
  {
    id: 1,
    jenisKendaraan: "MOBIL",

    langgananQty: 12,
    langgananRp: 1800000,

    voucherQty: 8,
    voucherRp: 400000,

    valetQty: 5,
    valetRp: 125000,

    kartuQty: 10,
    kartuRp: 100000,

    dendaQty: 2,
    dendaRp: 100000,
  },
  {
    id: 2,
    jenisKendaraan: "MOBIL_INAP",

    langgananQty: 4,
    langgananRp: 600000,

    voucherQty: 2,
    voucherRp: 100000,

    valetQty: 0,
    valetRp: 0,

    kartuQty: 2,
    kartuRp: 20000,

    dendaQty: 1,
    dendaRp: 50000,
  },
  {
    id: 3,
    jenisKendaraan: "MOTOR",

    langgananQty: 20,
    langgananRp: 1000000,

    voucherQty: 12,
    voucherRp: 240000,

    valetQty: 0,
    valetRp: 0,

    kartuQty: 15,
    kartuRp: 150000,

    dendaQty: 3,
    dendaRp: 75000,
  },
  {
    id: 4,
    jenisKendaraan: "MOTOR_INAP",

    langgananQty: 5,
    langgananRp: 250000,

    voucherQty: 2,
    voucherRp: 40000,

    valetQty: 0,
    valetRp: 0,

    kartuQty: 3,
    kartuRp: 30000,

    dendaQty: 0,
    dendaRp: 0,
  },
  {
    id: 5,
    jenisKendaraan: "VALET",

    langgananQty: 0,
    langgananRp: 0,

    voucherQty: 0,
    voucherRp: 0,

    valetQty: 15,
    valetRp: 375000,

    kartuQty: 2,
    kartuRp: 20000,

    dendaQty: 0,
    dendaRp: 0,
  },
];


/* =====================================================
   HELPERS
===================================================== */

const formatRupiah = (
  value: number,
): string => {
  return new Intl.NumberFormat(
    "id-ID",
    {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    },
  ).format(value);
};


const formatCompactRupiah = (
  value: number,
): string => {
  if (value >= 1_000_000_000) {
    return `Rp ${(value / 1_000_000_000)
      .toFixed(1)
      .replace(".", ",")}M`;
  }

  if (value >= 1_000_000) {
    return `Rp ${(value / 1_000_000)
      .toFixed(1)
      .replace(".", ",")}JT`;
  }

  if (value >= 1_000) {
    return `Rp ${(
      value / 1_000
    ).toFixed(0)}K`;
  }

  return formatRupiah(value);
};


/* =====================================================
   COMPONENT
===================================================== */

export default function LaporanPendapatan() {
  const [
    activeTab,
    setActiveTab,
  ] =
    useState<ActiveTab>(
      "ringkasan",
    );


  const [tahun, setTahun] =
    useState("2026");

  const [lokasi, setLokasi] =
    useState("Semua Lokasi");


  const [
    appliedTahun,
    setAppliedTahun,
  ] = useState("2026");

  const [
    appliedLokasi,
    setAppliedLokasi,
  ] = useState("Semua Lokasi");


  /* =====================================================
     FILTER DATA
  ===================================================== */

  const filteredData = useMemo(() => {
    return initialData.filter(
      (item) =>
        appliedLokasi ===
          "Semua Lokasi" ||
        item.lokasi ===
          appliedLokasi,
    );
  }, [
    appliedLokasi,
  ]);


  const chartData = useMemo(
    () =>
      filteredData.map((item) => ({
        ...item,

        total:
          item.casual +
          item.member +
          item.lainnya,
      })),
    [
      filteredData,
    ],
  );


  /* =====================================================
     TOTAL RINGKASAN
  ===================================================== */

  const totalCasual =
    filteredData.reduce(
      (total, item) =>
        total +
        item.casual,
      0,
    );


  const totalMember =
    filteredData.reduce(
      (total, item) =>
        total +
        item.member,
      0,
    );


  const totalLainnya =
    filteredData.reduce(
      (total, item) =>
        total +
        item.lainnya,
      0,
    );


  const grandTotal =
    totalCasual +
    totalMember +
    totalLainnya;


  /* =====================================================
     PERHITUNGAN CASUAL
  ===================================================== */

  const getCasualTotal = (
    item: CasualIncomeData,
  ) => {
    return (
      item.system +
      item.manual +
      item.mix +
      item.biayaTiketHilang
    );
  };


  const getCasualBersih = (
    item: CasualIncomeData,
  ) => {
    return (
      getCasualTotal(item) -
      item.masalah
    );
  };


  const totalCasualSystem =
    casualIncomeData.reduce(
      (total, item) =>
        total +
        item.system,
      0,
    );


  const totalCasualManual =
    casualIncomeData.reduce(
      (total, item) =>
        total +
        item.manual,
      0,
    );


  const totalCasualMix =
    casualIncomeData.reduce(
      (total, item) =>
        total +
        item.mix,
      0,
    );


  const totalTiketHilang =
    casualIncomeData.reduce(
      (total, item) =>
        total +
        item.biayaTiketHilang,
      0,
    );


  const totalPendapatanCasualDetail =
    casualIncomeData.reduce(
      (total, item) =>
        total +
        getCasualTotal(item),
      0,
    );


  const totalMasalah =
    casualIncomeData.reduce(
      (total, item) =>
        total +
        item.masalah,
      0,
    );


  const casualDetailTotal =
    casualIncomeData.reduce(
      (total, item) =>
        total +
        getCasualBersih(item),
      0,
    );


  /* =====================================================
     PERHITUNGAN PENDAPATAN LAINNYA
  ===================================================== */

  const getOtherIncomeTotal = (
    item: OtherIncomeData,
  ) => {
    return (
      item.langgananRp +
      item.voucherRp +
      item.valetRp +
      item.kartuRp +
      item.dendaRp
    );
  };


  const totalLanggananQty =
    otherIncomeData.reduce(
      (total, item) =>
        total +
        item.langgananQty,
      0,
    );


  const totalLanggananRp =
    otherIncomeData.reduce(
      (total, item) =>
        total +
        item.langgananRp,
      0,
    );


  const totalVoucherQty =
    otherIncomeData.reduce(
      (total, item) =>
        total +
        item.voucherQty,
      0,
    );


  const totalVoucherRp =
    otherIncomeData.reduce(
      (total, item) =>
        total +
        item.voucherRp,
      0,
    );


  const totalValetQty =
    otherIncomeData.reduce(
      (total, item) =>
        total +
        item.valetQty,
      0,
    );


  const totalValetRp =
    otherIncomeData.reduce(
      (total, item) =>
        total +
        item.valetRp,
      0,
    );


  const totalKartuQty =
    otherIncomeData.reduce(
      (total, item) =>
        total +
        item.kartuQty,
      0,
    );


  const totalKartuRp =
    otherIncomeData.reduce(
      (total, item) =>
        total +
        item.kartuRp,
      0,
    );


  const totalDendaQty =
    otherIncomeData.reduce(
      (total, item) =>
        total +
        item.dendaQty,
      0,
    );


  const totalDendaRp =
    otherIncomeData.reduce(
      (total, item) =>
        total +
        item.dendaRp,
      0,
    );


  const otherDetailTotal =
    otherIncomeData.reduce(
      (total, item) =>
        total +
        getOtherIncomeTotal(
          item,
        ),
      0,
    );


  /* =====================================================
     ACTIONS
  ===================================================== */

  const handleFilter = () => {
    setAppliedTahun(tahun);
    setAppliedLokasi(lokasi);
  };


  const handlePrint = () => {
    window.print();
  };


  const handleExport = () => {
    const headers = [
      "No",
      "Bulan",
      "Pendapatan Casual",
      "Pendapatan Member",
      "Pendapatan Lainnya",
      "Total Pendapatan",
    ];


    const rows: (
      | string
      | number
    )[][] =
      chartData.map(
        (item, index) => [
          index + 1,
          `${item.bulan} ${appliedTahun}`,
          item.casual,
          item.member,
          item.lainnya,
          item.total,
        ],
      );


    rows.push([
      "",
      "TOTAL",
      totalCasual,
      totalMember,
      totalLainnya,
      grandTotal,
    ]);


    const escapeCSV = (
      value:
        | string
        | number,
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
          .map(
            escapeCSV,
          )
          .join(","),
      )
      .join("\n");


    const blob =
      new Blob(
        [
          `\uFEFF${csvContent}`,
        ],
        {
          type:
            "text/csv;charset=utf-8;",
        },
      );


    const url =
      URL.createObjectURL(
        blob,
      );


    const link =
      document.createElement(
        "a",
      );


    link.href = url;

    link.download =
      `laporan-pendapatan-${appliedTahun}.csv`;


    document.body.appendChild(
      link,
    );

    link.click();

    document.body.removeChild(
      link,
    );

    URL.revokeObjectURL(
      url,
    );
  };


  /* =====================================================
     JSX
  ===================================================== */

  return (
    <div className="min-h-screen bg-[#F7F8FA]">

      <Sidebar />

      <Navbar />


      <main className="ml-64 p-8">

        {/* =================================================
            HEADER
        ================================================= */}

        <p className="text-sm text-[#98A2B3]">
          Laporan › Laporan Pendapatan
        </p>


        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Laporan Pendapatan
        </h1>



        {/* =================================================
            FILTER
        ================================================= */}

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

          {/* Tahun */}

          <div>
            <label className="mb-2 block text-xs font-medium text-[#667085]">
              Tahun
            </label>


            <select
              value={tahun}
              onChange={(event) =>
                setTahun(
                  event.target.value,
                )
              }
              className="
                min-w-[140px]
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
              <option value="2024">
                2024
              </option>

              <option value="2025">
                2025
              </option>

              <option value="2026">
                2026
              </option>
            </select>
          </div>


          {/* Lokasi */}

          <div>
            <label className="mb-2 block text-xs font-medium text-[#667085]">
              Lokasi Parkir
            </label>


            <select
              value={lokasi}
              onChange={(event) =>
                setLokasi(
                  event.target.value,
                )
              }
              className="
                min-w-[220px]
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
              <option value="Semua Lokasi">
                Semua Lokasi
              </option>

              <option value="PPS Jakarta">
                PPS Jakarta
              </option>
            </select>
          </div>


          <button
            type="button"
            onClick={
              handleFilter
            }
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



        {/* =================================================
            TAB
        ================================================= */}

        <div
          className="
            mt-5
            flex
            w-fit
            items-center
            rounded-xl
            border
            border-[#EAECF0]
            bg-white
            p-1
          "
        >

          <button
            type="button"
            onClick={() =>
              setActiveTab(
                "ringkasan",
              )
            }
            className={`
              rounded-lg
              px-4
              py-2
              text-sm
              font-medium
              transition
              ${
                activeTab ===
                "ringkasan"
                  ? "bg-[#0EA5E9] text-white shadow-sm"
                  : "text-[#667085] hover:bg-[#F9FAFB]"
              }
            `}
          >
            Ringkasan
          </button>


          <button
            type="button"
            onClick={() =>
              setActiveTab(
                "casual",
              )
            }
            className={`
              rounded-lg
              px-4
              py-2
              text-sm
              font-medium
              transition
              ${
                activeTab ===
                "casual"
                  ? "bg-[#0EA5E9] text-white shadow-sm"
                  : "text-[#667085] hover:bg-[#F9FAFB]"
              }
            `}
          >
            Pendapatan Casual
          </button>


          <button
            type="button"
            onClick={() =>
              setActiveTab(
                "lainnya",
              )
            }
            className={`
              rounded-lg
              px-4
              py-2
              text-sm
              font-medium
              transition
              ${
                activeTab ===
                "lainnya"
                  ? "bg-[#0EA5E9] text-white shadow-sm"
                  : "text-[#667085] hover:bg-[#F9FAFB]"
              }
            `}
          >
            Pendapatan Lainnya
          </button>

        </div>



        {/* =================================================
            TAB RINGKASAN
        ================================================= */}

        {activeTab ===
          "ringkasan" && (
          <>

            {/* SUMMARY */}

            <div
              className="
                mt-5
                grid
                grid-cols-4
                gap-4
              "
            >

              {/* TOTAL */}

              <div className="rounded-2xl border border-[#EAECF0] bg-white p-5">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F3FF] text-[#7F56D9]">
                  <Wallet
                    size={19}
                  />
                </div>

                <p className="mt-4 text-xs font-medium text-[#667085]">
                  TOTAL PENDAPATAN
                </p>

                <p className="mt-1 text-2xl font-bold text-[#101828]">
                  {formatCompactRupiah(
                    grandTotal,
                  )}
                </p>

                <p className="mt-1 text-xs text-[#98A2B3]">
                  Januari – Desember{" "}
                  {appliedTahun}
                </p>

              </div>


              {/* CASUAL */}

              <div className="rounded-2xl border border-[#EAECF0] bg-white p-5">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF8FF] text-[#0EA5E9]">
                  <CircleDollarSign
                    size={19}
                  />
                </div>

                <p className="mt-4 text-xs font-medium text-[#667085]">
                  PENDAPATAN CASUAL
                </p>

                <p className="mt-1 text-2xl font-bold text-[#026AA2]">
                  {formatCompactRupiah(
                    totalCasual,
                  )}
                </p>

                <p className="mt-1 text-xs text-[#98A2B3]">
                  Transaksi parkir casual
                </p>

              </div>


              {/* MEMBER */}

              <div className="rounded-2xl border border-[#EAECF0] bg-white p-5">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF3] text-[#12B76A]">
                  <Users
                    size={19}
                  />
                </div>

                <p className="mt-4 text-xs font-medium text-[#667085]">
                  PENDAPATAN MEMBER
                </p>

                <p className="mt-1 text-2xl font-bold text-[#027A48]">
                  {formatCompactRupiah(
                    totalMember,
                  )}
                </p>

                <p className="mt-1 text-xs text-[#98A2B3]">
                  Pendapatan member
                </p>

              </div>


              {/* LAINNYA */}

              <div className="rounded-2xl border border-[#EAECF0] bg-white p-5">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFAEB] text-[#F79009]">
                  <TrendingUp
                    size={19}
                  />
                </div>

                <p className="mt-4 text-xs font-medium text-[#667085]">
                  PENDAPATAN LAINNYA
                </p>

                <p className="mt-1 text-2xl font-bold text-[#B54708]">
                  {formatCompactRupiah(
                    totalLainnya,
                  )}
                </p>

                <p className="mt-1 text-xs text-[#98A2B3]">
                  Pendapatan non-parkir
                </p>

              </div>

            </div>



            {/* CHART */}

            <section className="mt-5 rounded-2xl border border-[#EAECF0] bg-white p-6">

              <div className="flex items-start justify-between gap-4">

                <div>
                  <h2 className="font-semibold text-[#101828]">
                    Grafik Pendapatan Tahunan
                  </h2>

                  <p className="mt-1 text-sm text-[#98A2B3]">
                    Januari – Desember{" "}
                    {appliedTahun}
                    {" · "}
                    {appliedLokasi}
                  </p>
                </div>


                <div className="rounded-full bg-[#EFF8FF] px-3 py-1.5 text-xs font-medium text-[#026AA2]">
                  {appliedTahun}
                </div>

              </div>


              <div className="mt-6 h-[360px]">

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <AreaChart
                    data={
                      chartData
                    }
                    margin={{
                      top: 5,
                      right: 10,
                      left: 10,
                      bottom: 0,
                    }}
                  >

                    <defs>

                      <linearGradient
                        id="casualGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#0EA5E9"
                          stopOpacity={
                            0.14
                          }
                        />

                        <stop
                          offset="95%"
                          stopColor="#0EA5E9"
                          stopOpacity={
                            0
                          }
                        />
                      </linearGradient>


                      <linearGradient
                        id="memberGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#10B981"
                          stopOpacity={
                            0.12
                          }
                        />

                        <stop
                          offset="95%"
                          stopColor="#10B981"
                          stopOpacity={
                            0
                          }
                        />
                      </linearGradient>

                    </defs>


                    <CartesianGrid
                      stroke="#EAECF0"
                      strokeDasharray="3 3"
                    />


                    <XAxis
                      dataKey="bulanSingkat"
                      axisLine={
                        false
                      }
                      tickLine={
                        false
                      }
                      tick={{
                        fill:
                          "#98A2B3",
                        fontSize:
                          11,
                      }}
                    />


                    <YAxis
                      axisLine={
                        false
                      }
                      tickLine={
                        false
                      }
                      tick={{
                        fill:
                          "#98A2B3",
                        fontSize:
                          11,
                      }}
                      tickFormatter={(
                        value,
                      ) =>
                        `${Math.round(
                          Number(
                            value,
                          ) /
                            1_000_000,
                        )} jt`
                      }
                    />


                    <Tooltip
                      formatter={(
                        value,
                        name,
                      ) => [
                        formatRupiah(
                          Number(
                            value,
                          ),
                        ),
                        name,
                      ]}
                      labelFormatter={(
                        label,
                      ) =>
                        `${label} ${appliedTahun}`
                      }
                      contentStyle={{
                        borderRadius:
                          "12px",
                        border:
                          "1px solid #EAECF0",
                        boxShadow:
                          "0 8px 20px rgba(16,24,40,0.08)",
                        fontSize:
                          "12px",
                      }}
                    />


                    <Legend
                      iconType="plainline"
                      wrapperStyle={{
                        paddingTop:
                          "15px",
                        fontSize:
                          "12px",
                      }}
                    />


                    <Area
                      type="monotone"
                      dataKey="casual"
                      name="Casual"
                      stroke="#0EA5E9"
                      strokeWidth={
                        2.5
                      }
                      fill="url(#casualGradient)"
                      dot={
                        false
                      }
                    />


                    <Area
                      type="monotone"
                      dataKey="member"
                      name="Member"
                      stroke="#10B981"
                      strokeWidth={
                        2.5
                      }
                      fill="url(#memberGradient)"
                      dot={
                        false
                      }
                    />


                    <Area
                      type="monotone"
                      dataKey="lainnya"
                      name="Lainnya"
                      stroke="#F59E0B"
                      strokeWidth={
                        2.5
                      }
                      fill="transparent"
                      dot={
                        false
                      }
                    />


                    <Area
                      type="monotone"
                      dataKey="total"
                      name="Total"
                      stroke="#7F56D9"
                      strokeWidth={
                        3
                      }
                      fill="transparent"
                      dot={
                        false
                      }
                    />

                  </AreaChart>
                </ResponsiveContainer>

              </div>

            </section>



            {/* TABLE RINGKASAN */}

            <section className="mt-5 overflow-hidden rounded-2xl border border-[#EAECF0] bg-white">

              <div className="flex items-center justify-between border-b border-[#EAECF0] px-5 py-5">

                <div>
                  <h2 className="font-semibold text-[#101828]">
                    Rincian Pendapatan
                  </h2>

                  <p className="mt-1 text-xs text-[#98A2B3]">
                    Rekap pendapatan bulanan
                  </p>
                </div>


                <div className="flex gap-2">

                  <button
                    type="button"
                    onClick={
                      handlePrint
                    }
                    className="flex items-center gap-2 rounded-lg border border-[#D0D5DD] bg-white px-4 py-2 text-sm text-[#344054] hover:bg-[#F9FAFB]"
                  >
                    <Printer
                      size={
                        16
                      }
                    />
                    Cetak
                  </button>


                  <button
                    type="button"
                    onClick={
                      handleExport
                    }
                    className="flex items-center gap-2 rounded-lg border border-[#D0D5DD] bg-white px-4 py-2 text-sm text-[#344054] hover:bg-[#F9FAFB]"
                  >
                    <Download
                      size={
                        16
                      }
                    />
                    Excel
                  </button>

                </div>

              </div>


              <div className="overflow-x-auto">

                <table className="w-full min-w-[1000px]">

                  <thead className="bg-[#F9FAFB]">
                    <tr>

                      <th className="w-16 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                        No
                      </th>

                      <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                        Bulan
                      </th>

                      <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                        Casual
                      </th>

                      <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                        Member
                      </th>

                      <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                        Pendapatan Lainnya
                      </th>

                      <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                        Total Pendapatan
                      </th>

                    </tr>
                  </thead>


                  <tbody>

                    {chartData.map(
                      (
                        item,
                        index,
                      ) => (

                        <tr
                          key={
                            item.id
                          }
                          className="border-b border-[#F2F4F7] hover:bg-[#F9FAFB]"
                        >

                          <td className="px-4 py-4 text-sm text-[#98A2B3]">
                            {index +
                              1}
                          </td>

                          <td className="px-4 py-4 text-sm font-medium text-[#344054]">
                            {
                              item.bulan
                            }{" "}
                            {
                              appliedTahun
                            }
                          </td>

                          <td className="px-4 py-4 text-right text-sm text-[#344054]">
                            {formatRupiah(
                              item.casual,
                            )}
                          </td>

                          <td className="px-4 py-4 text-right text-sm text-[#344054]">
                            {formatRupiah(
                              item.member,
                            )}
                          </td>

                          <td className="px-4 py-4 text-right text-sm text-[#344054]">
                            {formatRupiah(
                              item.lainnya,
                            )}
                          </td>

                          <td className="px-4 py-4 text-right text-sm font-semibold text-[#101828]">
                            {formatRupiah(
                              item.total,
                            )}
                          </td>

                        </tr>

                      ),
                    )}

                  </tbody>


                  <tfoot className="bg-[#F9FAFB]">

                    <tr>

                      <td
                        colSpan={
                          2
                        }
                        className="px-4 py-4 text-sm font-semibold text-[#101828]"
                      >
                        TOTAL
                      </td>

                      <td className="px-4 py-4 text-right text-sm font-semibold text-[#026AA2]">
                        {formatRupiah(
                          totalCasual,
                        )}
                      </td>

                      <td className="px-4 py-4 text-right text-sm font-semibold text-[#027A48]">
                        {formatRupiah(
                          totalMember,
                        )}
                      </td>

                      <td className="px-4 py-4 text-right text-sm font-semibold text-[#B54708]">
                        {formatRupiah(
                          totalLainnya,
                        )}
                      </td>

                      <td className="px-4 py-4 text-right text-base font-bold text-[#7F56D9]">
                        {formatRupiah(
                          grandTotal,
                        )}
                      </td>

                    </tr>

                  </tfoot>

                </table>

              </div>

            </section>

          </>
        )}



        {/* =================================================
            TAB PENDAPATAN CASUAL
        ================================================= */}

        {activeTab ===
          "casual" && (
          <section className="mt-5 overflow-hidden rounded-2xl border border-[#EAECF0] bg-white">

            <div className="flex items-center justify-between border-b border-[#EAECF0] px-5 py-5">

              <div>
                <h2 className="font-semibold text-[#101828]">
                  Pendapatan Casual
                </h2>

                <p className="mt-1 text-xs text-[#98A2B3]">
                  Rincian pendapatan parkir casual berdasarkan jenis kendaraan
                </p>
              </div>


              <div className="text-right">
                <p className="text-xs text-[#98A2B3]">
                  Total Pendapatan Bersih
                </p>

                <p className="mt-1 text-lg font-bold text-[#027A48]">
                  {formatRupiah(
                    casualDetailTotal,
                  )}
                </p>
              </div>

            </div>


            <div className="overflow-x-auto">

              <table className="w-full min-w-[1350px]">

                <thead className="bg-[#F9FAFB]">

                  <tr>
                    <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                      No
                    </th>

                    <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                      Jenis Kendaraan
                    </th>

                    <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                      System
                    </th>

                    <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                      Manual
                    </th>

                    <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                      Mix
                    </th>

                    <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                      Biaya Tiket Hilang
                    </th>

                    <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                      Total Pendapatan
                    </th>

                    <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                      Masalah
                    </th>

                    <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                      Pendapatan Bersih
                    </th>
                  </tr>

                </thead>


                <tbody>

                  {casualIncomeData.map(
                    (
                      item,
                      index,
                    ) => (

                      <tr
                        key={
                          item.id
                        }
                        className="border-b border-[#F2F4F7] hover:bg-[#F9FAFB]"
                      >

                        <td className="px-4 py-4 text-sm text-[#98A2B3]">
                          {index +
                            1}
                        </td>

                        <td className="px-4 py-4 text-sm font-medium text-[#344054]">
                          {
                            item.jenisKendaraan
                          }
                        </td>

                        <td className="px-4 py-4 text-right text-sm">
                          {formatRupiah(
                            item.system,
                          )}
                        </td>

                        <td className="px-4 py-4 text-right text-sm">
                          {formatRupiah(
                            item.manual,
                          )}
                        </td>

                        <td className="px-4 py-4 text-right text-sm">
                          {formatRupiah(
                            item.mix,
                          )}
                        </td>

                        <td className="px-4 py-4 text-right text-sm">
                          {formatRupiah(
                            item.biayaTiketHilang,
                          )}
                        </td>

                        <td className="px-4 py-4 text-right text-sm font-semibold text-[#026AA2]">
                          {formatRupiah(
                            getCasualTotal(
                              item,
                            ),
                          )}
                        </td>

                        <td className="px-4 py-4 text-right text-sm text-[#B42318]">
                          {formatRupiah(
                            item.masalah,
                          )}
                        </td>

                        <td className="px-4 py-4 text-right text-sm font-bold text-[#027A48]">
                          {formatRupiah(
                            getCasualBersih(
                              item,
                            ),
                          )}
                        </td>

                      </tr>

                    ),
                  )}

                </tbody>


                <tfoot className="bg-[#F9FAFB]">

                  <tr>

                    <td
                      colSpan={
                        2
                      }
                      className="px-4 py-4 text-sm font-bold text-[#101828]"
                    >
                      TOTAL
                    </td>

                    <td className="px-4 py-4 text-right text-sm font-bold">
                      {formatRupiah(
                        totalCasualSystem,
                      )}
                    </td>

                    <td className="px-4 py-4 text-right text-sm font-bold">
                      {formatRupiah(
                        totalCasualManual,
                      )}
                    </td>

                    <td className="px-4 py-4 text-right text-sm font-bold">
                      {formatRupiah(
                        totalCasualMix,
                      )}
                    </td>

                    <td className="px-4 py-4 text-right text-sm font-bold">
                      {formatRupiah(
                        totalTiketHilang,
                      )}
                    </td>

                    <td className="px-4 py-4 text-right text-sm font-bold text-[#026AA2]">
                      {formatRupiah(
                        totalPendapatanCasualDetail,
                      )}
                    </td>

                    <td className="px-4 py-4 text-right text-sm font-bold text-[#B42318]">
                      {formatRupiah(
                        totalMasalah,
                      )}
                    </td>

                    <td className="px-4 py-4 text-right text-sm font-bold text-[#027A48]">
                      {formatRupiah(
                        casualDetailTotal,
                      )}
                    </td>

                  </tr>

                </tfoot>

              </table>

            </div>

          </section>
        )}



        {/* =================================================
            TAB PENDAPATAN LAINNYA
        ================================================= */}

        {activeTab ===
          "lainnya" && (
          <section className="mt-5 overflow-hidden rounded-2xl border border-[#EAECF0] bg-white">

            <div className="flex items-center justify-between border-b border-[#EAECF0] px-5 py-5">

              <div>
                <h2 className="font-semibold text-[#101828]">
                  Pendapatan Lainnya
                </h2>

                <p className="mt-1 text-xs text-[#98A2B3]">
                  Langganan, voucher, valet, kartu dan denda ganti nomor polisi
                </p>
              </div>


              <div className="text-right">
                <p className="text-xs text-[#98A2B3]">
                  Total Pendapatan Lainnya
                </p>

                <p className="mt-1 text-lg font-bold text-[#F79009]">
                  {formatRupiah(
                    otherDetailTotal,
                  )}
                </p>
              </div>

            </div>


            <div className="overflow-x-auto">

              <table className="w-full min-w-[1650px]">

                <thead>

                  <tr className="bg-[#F9FAFB]">

                    <th
                      rowSpan={
                        2
                      }
                      className="px-4 py-4 text-left text-xs font-medium text-[#667085]"
                    >
                      No
                    </th>

                    <th
                      rowSpan={
                        2
                      }
                      className="px-4 py-4 text-left text-xs font-medium text-[#667085]"
                    >
                      Jenis Kendaraan
                    </th>


                    {[
                      "Langganan",
                      "Voucher",
                      "Valet",
                      "Kartu",
                      "Denda Ganti Nopol",
                    ].map(
                      (
                        heading,
                      ) => (

                        <th
                          key={
                            heading
                          }
                          colSpan={
                            2
                          }
                          className="border-l border-[#EAECF0] px-4 py-3 text-center text-xs font-semibold text-[#344054]"
                        >
                          {
                            heading
                          }
                        </th>

                      ),
                    )}


                    <th
                      rowSpan={
                        2
                      }
                      className="border-l border-[#EAECF0] px-4 py-4 text-right text-xs font-semibold text-[#344054]"
                    >
                      Total
                    </th>

                  </tr>


                  <tr className="bg-[#F9FAFB]">

                    {[
                      "langganan",
                      "voucher",
                      "valet",
                      "kartu",
                      "denda",
                    ].flatMap(
                      (
                        key,
                      ) => [

                        <th
                          key={`${key}-qty`}
                          className="border-l border-[#EAECF0] px-3 py-3 text-center text-[11px] font-medium text-[#667085]"
                        >
                          Qty
                        </th>,

                        <th
                          key={`${key}-rp`}
                          className="px-3 py-3 text-right text-[11px] font-medium text-[#667085]"
                        >
                          Rp
                        </th>,

                      ],
                    )}

                  </tr>

                </thead>


                <tbody>

                  {otherIncomeData.map(
                    (
                      item,
                      index,
                    ) => {

                      const groups = [
                        [
                          item.langgananQty,
                          item.langgananRp,
                        ],
                        [
                          item.voucherQty,
                          item.voucherRp,
                        ],
                        [
                          item.valetQty,
                          item.valetRp,
                        ],
                        [
                          item.kartuQty,
                          item.kartuRp,
                        ],
                        [
                          item.dendaQty,
                          item.dendaRp,
                        ],
                      ];


                      return (

                        <tr
                          key={
                            item.id
                          }
                          className="border-b border-[#F2F4F7] hover:bg-[#F9FAFB]"
                        >

                          <td className="px-4 py-4 text-sm text-[#98A2B3]">
                            {index +
                              1}
                          </td>

                          <td className="px-4 py-4 text-sm font-medium text-[#344054]">
                            {
                              item.jenisKendaraan
                            }
                          </td>


                          {groups.flatMap(
                            (
                              [
                                qty,
                                rp,
                              ],
                              groupIndex,
                            ) => [

                              <td
                                key={`${item.id}-${groupIndex}-qty`}
                                className="border-l border-[#F2F4F7] px-3 py-4 text-center text-sm"
                              >
                                {
                                  qty
                                }
                              </td>,

                              <td
                                key={`${item.id}-${groupIndex}-rp`}
                                className="whitespace-nowrap px-3 py-4 text-right text-sm"
                              >
                                {formatRupiah(
                                  rp,
                                )}
                              </td>,

                            ],
                          )}


                          <td className="border-l border-[#F2F4F7] px-4 py-4 text-right text-sm font-bold text-[#F79009]">
                            {formatRupiah(
                              getOtherIncomeTotal(
                                item,
                              ),
                            )}
                          </td>

                        </tr>

                      );

                    },
                  )}

                </tbody>


                <tfoot className="bg-[#F9FAFB]">

                  <tr>

                    <td
                      colSpan={
                        2
                      }
                      className="px-4 py-4 text-sm font-bold text-[#101828]"
                    >
                      TOTAL
                    </td>


                    <td className="border-l border-[#EAECF0] px-3 py-4 text-center text-sm font-bold">
                      {
                        totalLanggananQty
                      }
                    </td>

                    <td className="px-3 py-4 text-right text-sm font-bold">
                      {formatRupiah(
                        totalLanggananRp,
                      )}
                    </td>


                    <td className="border-l border-[#EAECF0] px-3 py-4 text-center text-sm font-bold">
                      {
                        totalVoucherQty
                      }
                    </td>

                    <td className="px-3 py-4 text-right text-sm font-bold">
                      {formatRupiah(
                        totalVoucherRp,
                      )}
                    </td>


                    <td className="border-l border-[#EAECF0] px-3 py-4 text-center text-sm font-bold">
                      {
                        totalValetQty
                      }
                    </td>

                    <td className="px-3 py-4 text-right text-sm font-bold">
                      {formatRupiah(
                        totalValetRp,
                      )}
                    </td>


                    <td className="border-l border-[#EAECF0] px-3 py-4 text-center text-sm font-bold">
                      {
                        totalKartuQty
                      }
                    </td>

                    <td className="px-3 py-4 text-right text-sm font-bold">
                      {formatRupiah(
                        totalKartuRp,
                      )}
                    </td>


                    <td className="border-l border-[#EAECF0] px-3 py-4 text-center text-sm font-bold">
                      {
                        totalDendaQty
                      }
                    </td>

                    <td className="px-3 py-4 text-right text-sm font-bold">
                      {formatRupiah(
                        totalDendaRp,
                      )}
                    </td>


                    <td className="border-l border-[#EAECF0] px-4 py-4 text-right text-base font-bold text-[#F79009]">
                      {formatRupiah(
                        otherDetailTotal,
                      )}
                    </td>

                  </tr>

                </tfoot>

              </table>

            </div>

          </section>
        )}

      </main>

    </div>
  );
}