import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  Download,
  Printer,
  Search,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";


/* =====================================================
   TYPES
===================================================== */

type IncomeItem = {
  qty: number;
  transaksi: number;
};


type ParkirLokasiRecord = {
  id: number;
  tanggal: string;

  lokasiId: number;
  namaLokasi: string;

  motor: IncomeItem;
  mobil: IncomeItem;
  valet: IncomeItem;
  free: IncomeItem;

  tamuInapMotor: IncomeItem;
  tamuInapMobil: IncomeItem;

  freeMotor: IncomeItem;
  freeMobil: IncomeItem;

  flatMotor: IncomeItem;
  flatMobil: IncomeItem;
};


type RekapLokasi = {
  lokasiId: number;
  namaLokasi: string;

  motor: IncomeItem;
  mobil: IncomeItem;
  valet: IncomeItem;
  free: IncomeItem;

  tamuInapMotor: IncomeItem;
  tamuInapMobil: IncomeItem;

  freeMotor: IncomeItem;
  freeMobil: IncomeItem;

  flatMotor: IncomeItem;
  flatMobil: IncomeItem;
};


/* =====================================================
   KATEGORI
===================================================== */

const categories = [
  {
    key: "motor",
    label: "Motor",
  },
  {
    key: "mobil",
    label: "Mobil",
  },
  {
    key: "valet",
    label: "Valet",
  },
  {
    key: "free",
    label: "Free",
  },
  {
    key: "tamuInapMotor",
    label: "Tamu Inap Motor",
  },
  {
    key: "tamuInapMobil",
    label: "Tamu Inap Mobil",
  },
  {
    key: "freeMotor",
    label: "Free Motor",
  },
  {
    key: "freeMobil",
    label: "Free Mobil",
  },
  {
    key: "flatMotor",
    label: "Flat Motor",
  },
  {
    key: "flatMobil",
    label: "Flat Mobil",
  },
] as const;


type CategoryKey =
  (typeof categories)[number]["key"];


/* =====================================================
   DUMMY DATA
===================================================== */

const initialData: ParkirLokasiRecord[] = [
  {
    id: 1,
    tanggal: "2025-06-01",

    lokasiId: 1,
    namaLokasi: "Putra Perwira Sejati",

    motor: {
      qty: 120,
      transaksi: 2760000,
    },

    mobil: {
      qty: 85,
      transaksi: 8500000,
    },

    valet: {
      qty: 12,
      transaksi: 300000,
    },

    free: {
      qty: 4,
      transaksi: 0,
    },

    tamuInapMotor: {
      qty: 3,
      transaksi: 90000,
    },

    tamuInapMobil: {
      qty: 2,
      transaksi: 200000,
    },

    freeMotor: {
      qty: 2,
      transaksi: 0,
    },

    freeMobil: {
      qty: 1,
      transaksi: 0,
    },

    flatMotor: {
      qty: 5,
      transaksi: 125000,
    },

    flatMobil: {
      qty: 3,
      transaksi: 300000,
    },
  },

  {
    id: 2,
    tanggal: "2025-06-02",

    lokasiId: 1,
    namaLokasi: "Putra Perwira Sejati",

    motor: {
      qty: 98,
      transaksi: 2254000,
    },

    mobil: {
      qty: 72,
      transaksi: 7200000,
    },

    valet: {
      qty: 8,
      transaksi: 200000,
    },

    free: {
      qty: 2,
      transaksi: 0,
    },

    tamuInapMotor: {
      qty: 2,
      transaksi: 60000,
    },

    tamuInapMobil: {
      qty: 1,
      transaksi: 100000,
    },

    freeMotor: {
      qty: 1,
      transaksi: 0,
    },

    freeMobil: {
      qty: 1,
      transaksi: 0,
    },

    flatMotor: {
      qty: 3,
      transaksi: 75000,
    },

    flatMobil: {
      qty: 2,
      transaksi: 200000,
    },
  },

  {
    id: 3,
    tanggal: "2025-06-03",

    lokasiId: 2,
    namaLokasi: "PPS Sudirman",

    motor: {
      qty: 88,
      transaksi: 2024000,
    },

    mobil: {
      qty: 64,
      transaksi: 6400000,
    },

    valet: {
      qty: 10,
      transaksi: 250000,
    },

    free: {
      qty: 3,
      transaksi: 0,
    },

    tamuInapMotor: {
      qty: 1,
      transaksi: 30000,
    },

    tamuInapMobil: {
      qty: 2,
      transaksi: 200000,
    },

    freeMotor: {
      qty: 2,
      transaksi: 0,
    },

    freeMobil: {
      qty: 1,
      transaksi: 0,
    },

    flatMotor: {
      qty: 4,
      transaksi: 100000,
    },

    flatMobil: {
      qty: 3,
      transaksi: 300000,
    },
  },

  {
    id: 4,
    tanggal: "2025-06-04",

    lokasiId: 3,
    namaLokasi: "PPS Kemang",

    motor: {
      qty: 72,
      transaksi: 1656000,
    },

    mobil: {
      qty: 51,
      transaksi: 5100000,
    },

    valet: {
      qty: 7,
      transaksi: 175000,
    },

    free: {
      qty: 2,
      transaksi: 0,
    },

    tamuInapMotor: {
      qty: 2,
      transaksi: 60000,
    },

    tamuInapMobil: {
      qty: 1,
      transaksi: 100000,
    },

    freeMotor: {
      qty: 1,
      transaksi: 0,
    },

    freeMobil: {
      qty: 1,
      transaksi: 0,
    },

    flatMotor: {
      qty: 3,
      transaksi: 75000,
    },

    flatMobil: {
      qty: 2,
      transaksi: 200000,
    },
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


const formatTanggal = (
  value: string,
): string => {
  return new Date(
    `${value}T00:00:00`,
  ).toLocaleDateString(
    "id-ID",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    },
  );
};


const emptyIncome = (): IncomeItem => ({
  qty: 0,
  transaksi: 0,
});


/* =====================================================
   COMPONENT
===================================================== */

export default function ParkirByLokasi() {
  const [
    tanggalAwal,
    setTanggalAwal,
  ] = useState(
    "2025-06-01",
  );

  const [
    tanggalAkhir,
    setTanggalAkhir,
  ] = useState(
    "2025-06-09",
  );


  const [
    appliedTanggalAwal,
    setAppliedTanggalAwal,
  ] = useState(
    "2025-06-01",
  );

  const [
    appliedTanggalAkhir,
    setAppliedTanggalAkhir,
  ] = useState(
    "2025-06-09",
  );


  const [
    search,
    setSearch,
  ] = useState("");

  const [
    pageSize,
    setPageSize,
  ] = useState(10);

  const [
    currentPage,
    setCurrentPage,
  ] = useState(1);


  /* =====================================================
     FILTER BERDASARKAN PERIODE
  ===================================================== */

  const periodData =
    useMemo(() => {
      return initialData.filter(
        (item) =>
          item.tanggal >=
            appliedTanggalAwal &&
          item.tanggal <=
            appliedTanggalAkhir,
      );
    }, [
      appliedTanggalAwal,
      appliedTanggalAkhir,
    ]);


  /* =====================================================
     GROUP / AGGREGATE PER LOKASI
  ===================================================== */

  const rekapLokasi =
    useMemo(() => {
      const map =
        new Map<
          number,
          RekapLokasi
        >();


      periodData.forEach(
        (record) => {
          let lokasi =
            map.get(
              record.lokasiId,
            );


          if (!lokasi) {
            lokasi = {
              lokasiId:
                record.lokasiId,

              namaLokasi:
                record.namaLokasi,

              motor:
                emptyIncome(),

              mobil:
                emptyIncome(),

              valet:
                emptyIncome(),

              free:
                emptyIncome(),

              tamuInapMotor:
                emptyIncome(),

              tamuInapMobil:
                emptyIncome(),

              freeMotor:
                emptyIncome(),

              freeMobil:
                emptyIncome(),

              flatMotor:
                emptyIncome(),

              flatMobil:
                emptyIncome(),
            };


            map.set(
              record.lokasiId,
              lokasi,
            );
          }


          categories.forEach(
            (category) => {
              lokasi[
                category.key
              ].qty +=
                record[
                  category.key
                ].qty;


              lokasi[
                category.key
              ].transaksi +=
                record[
                  category.key
                ].transaksi;
            },
          );
        },
      );


      return Array.from(
        map.values(),
      );
    }, [
      periodData,
    ]);


  /* =====================================================
     SEARCH
  ===================================================== */

  const filteredData =
    useMemo(() => {
      const keyword =
        search
          .trim()
          .toLowerCase();


      if (!keyword) {
        return rekapLokasi;
      }


      return rekapLokasi.filter(
        (item) =>
          item.namaLokasi
            .toLowerCase()
            .includes(
              keyword,
            ),
      );
    }, [
      rekapLokasi,
      search,
    ]);


  /* =====================================================
     PAGINATION
  ===================================================== */

  const totalPages =
    Math.max(
      1,
      Math.ceil(
        filteredData.length /
          pageSize,
      ),
    );


  const paginatedData =
    useMemo(() => {
      const start =
        (currentPage - 1) *
        pageSize;


      return filteredData.slice(
        start,
        start + pageSize,
      );
    }, [
      filteredData,
      currentPage,
      pageSize,
    ]);


  useEffect(() => {
    setCurrentPage(1);
  }, [
    search,
    pageSize,
    appliedTanggalAwal,
    appliedTanggalAkhir,
  ]);


  useEffect(() => {
    if (
      currentPage >
      totalPages
    ) {
      setCurrentPage(
        totalPages,
      );
    }
  }, [
    currentPage,
    totalPages,
  ]);


  /* =====================================================
     TOTAL PER CATEGORY
  ===================================================== */

  const getCategoryTotal = (
    key: CategoryKey,
  ) => {
    return filteredData.reduce(
      (total, item) => ({
        qty:
          total.qty +
          item[key].qty,

        transaksi:
          total.transaksi +
          item[key]
            .transaksi,
      }),
      {
        qty: 0,
        transaksi: 0,
      },
    );
  };


  /* =====================================================
     GRAND TOTAL
  ===================================================== */

  const grandTotalQty =
    categories.reduce(
      (
        total,
        category,
      ) =>
        total +
        getCategoryTotal(
          category.key,
        ).qty,
      0,
    );


  const grandTotalPendapatan =
    categories.reduce(
      (
        total,
        category,
      ) =>
        total +
        getCategoryTotal(
          category.key,
        ).transaksi,
      0,
    );


  /* =====================================================
     ACTION
  ===================================================== */

  const handleFilter = () => {
    if (
      tanggalAwal >
      tanggalAkhir
    ) {
      window.alert(
        "Tanggal awal tidak boleh lebih besar dari tanggal akhir.",
      );

      return;
    }


    setAppliedTanggalAwal(
      tanggalAwal,
    );

    setAppliedTanggalAkhir(
      tanggalAkhir,
    );

    setCurrentPage(1);
  };


  const handlePrint = () => {
    window.print();
  };


  const handleExport = () => {
    const headers = [
      "No",
      "Nama Lokasi",

      ...categories.flatMap(
        (category) => [
          `${category.label} Qty`,
          `${category.label} Pendapatan`,
        ],
      ),

      "Total Qty",
      "Total Pendapatan",
    ];


    const rows:
      (
        | string
        | number
      )[][] =
      filteredData.map(
        (
          item,
          index,
        ) => {
          const totalQty =
            categories.reduce(
              (
                total,
                category,
              ) =>
                total +
                item[
                  category.key
                ].qty,
              0,
            );


          const totalPendapatan =
            categories.reduce(
              (
                total,
                category,
              ) =>
                total +
                item[
                  category.key
                ].transaksi,
              0,
            );


          return [
            index + 1,

            item.namaLokasi,

            ...categories.flatMap(
              (category) => [
                item[
                  category.key
                ].qty,

                item[
                  category.key
                ].transaksi,
              ],
            ),

            totalQty,
            totalPendapatan,
          ];
        },
      );


    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(
                value,
              ).replace(
                /"/g,
                '""',
              )}"`,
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
      `parkir-by-lokasi-${appliedTanggalAwal}-${appliedTanggalAkhir}.csv`;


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


  const startNumber =
    (currentPage - 1) *
    pageSize;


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
          Laporan › Parkir By Lokasi
        </p>


        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Laporan Total Income Per Kantong Parkir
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

          {/* MULAI */}

          <div>

            <label className="mb-2 block text-xs font-medium text-[#667085]">
              Mulai Tanggal
            </label>


            <input
              type="date"
              value={
                tanggalAwal
              }
              onChange={(
                event,
              ) =>
                setTanggalAwal(
                  event.target
                    .value,
                )
              }
              className="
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
            />

          </div>


          {/* SAMPAI */}

          <div>

            <label className="mb-2 block text-xs font-medium text-[#667085]">
              Sampai Tanggal
            </label>


            <input
              type="date"
              value={
                tanggalAkhir
              }
              onChange={(
                event,
              ) =>
                setTanggalAkhir(
                  event.target
                    .value,
                )
              }
              className="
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
            />

          </div>


          {/* TAMPIL */}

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


          {/* CETAK */}

          <button
            type="button"
            onClick={
              handlePrint
            }
            className="
              flex
              items-center
              gap-2
              rounded-lg
              border
              border-[#D0D5DD]
              bg-white
              px-4
              py-2.5
              text-sm
              text-[#344054]
              transition
              hover:bg-[#F9FAFB]
            "
          >
            <Printer
              size={16}
            />

            Cetak Data
          </button>


          {/* EXCEL */}

          <button
            type="button"
            onClick={
              handleExport
            }
            className="
              flex
              items-center
              gap-2
              rounded-lg
              border
              border-[#D0D5DD]
              bg-white
              px-4
              py-2.5
              text-sm
              text-[#344054]
              transition
              hover:bg-[#F9FAFB]
            "
          >
            <Download
              size={16}
            />

            Export Excel
          </button>

        </section>



        {/* =================================================
            TABLE CARD
        ================================================= */}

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

          {/* HEADER CARD */}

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

            <div>

              <h2 className="font-semibold text-[#101828]">
                Parkir By Lokasi
              </h2>


              <p className="mt-1 text-xs text-[#98A2B3]">
                {formatTanggal(
                  appliedTanggalAwal,
                )}
                {" – "}
                {formatTanggal(
                  appliedTanggalAkhir,
                )}
              </p>

            </div>


            <div className="flex gap-2">

              <button
                type="button"
                onClick={
                  handlePrint
                }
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
                  hover:bg-[#F9FAFB]
                "
              >
                <Printer
                  size={16}
                />

                Cetak
              </button>


              <button
                type="button"
                onClick={
                  handleExport
                }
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
                  hover:bg-[#F9FAFB]
                "
              >
                <Download
                  size={16}
                />

                Excel
              </button>

            </div>

          </div>



          {/* =================================================
              SEARCH
          ================================================= */}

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

            <div className="flex items-center gap-3">

              <select
                value={
                  pageSize
                }
                onChange={(
                  event,
                ) =>
                  setPageSize(
                    Number(
                      event.target
                        .value,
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
                  text-[#344054]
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
                  onChange={(
                    event,
                  ) =>
                    setSearch(
                      event.target
                        .value,
                    )
                  }
                  placeholder="Cari lokasi..."
                  className="
                    w-full
                    rounded-lg
                    border
                    border-[#D0D5DD]
                    bg-white
                    py-2
                    pl-9
                    pr-3
                    text-sm
                    text-[#344054]
                    outline-none
                    focus:border-[#0EA5E9]
                  "
                />

              </div>


              <span className="text-sm text-[#98A2B3]">
                {
                  filteredData.length
                }{" "}
                lokasi
              </span>

            </div>

          </div>



          {/* =================================================
              TABLE
          ================================================= */}

          <div className="overflow-x-auto">

            <table className="w-full min-w-[2850px]">

              <thead>

                {/* GROUP HEADER */}

                <tr className="bg-[#F9FAFB]">

                  <th
                    rowSpan={2}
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
                    rowSpan={2}
                    className="
                      min-w-[200px]
                      px-4
                      py-4
                      text-left
                      text-xs
                      font-medium
                      text-[#667085]
                    "
                  >
                    Nama Lokasi
                  </th>


                  {categories.map(
                    (category) => (

                      <th
                        key={
                          category.key
                        }
                        colSpan={2}
                        className="
                          border-l
                          border-[#EAECF0]
                          px-4
                          py-3
                          text-center
                          text-xs
                          font-semibold
                          text-[#344054]
                        "
                      >
                        {
                          category.label
                        }
                      </th>

                    ),
                  )}


                  <th
                    colSpan={2}
                    className="
                      border-l
                      border-[#EAECF0]
                      px-4
                      py-3
                      text-center
                      text-xs
                      font-bold
                      text-[#026AA2]
                    "
                  >
                    Total
                  </th>

                </tr>



                {/* SUB HEADER */}

                <tr className="bg-[#F9FAFB]">

                  {categories.flatMap(
                    (category) => [

                      <th
                        key={`${category.key}-qty`}
                        className="
                          border-l
                          border-[#EAECF0]
                          px-4
                          py-3
                          text-center
                          text-[11px]
                          font-medium
                          text-[#667085]
                        "
                      >
                        Qty
                      </th>,

                      <th
                        key={`${category.key}-rp`}
                        className="
                          min-w-[135px]
                          px-4
                          py-3
                          text-right
                          text-[11px]
                          font-medium
                          text-[#667085]
                        "
                      >
                        Pendapatan
                      </th>,

                    ],
                  )}


                  <th
                    className="
                      border-l
                      border-[#EAECF0]
                      px-4
                      py-3
                      text-center
                      text-[11px]
                      font-semibold
                      text-[#026AA2]
                    "
                  >
                    Qty
                  </th>


                  <th
                    className="
                      min-w-[155px]
                      px-4
                      py-3
                      text-right
                      text-[11px]
                      font-semibold
                      text-[#026AA2]
                    "
                  >
                    Pendapatan
                  </th>

                </tr>

              </thead>



              <tbody>

                {paginatedData.length >
                0 ? (

                  paginatedData.map(
                    (
                      item,
                      index,
                    ) => {

                      const totalQty =
                        categories.reduce(
                          (
                            total,
                            category,
                          ) =>
                            total +
                            item[
                              category
                                .key
                            ].qty,
                          0,
                        );


                      const totalPendapatan =
                        categories.reduce(
                          (
                            total,
                            category,
                          ) =>
                            total +
                            item[
                              category
                                .key
                            ]
                              .transaksi,
                          0,
                        );


                      return (

                        <tr
                          key={
                            item.lokasiId
                          }
                          className="
                            border-b
                            border-[#F2F4F7]
                            transition
                            hover:bg-[#F9FAFB]
                          "
                        >

                          <td className="px-4 py-4 text-sm text-[#98A2B3]">
                            {startNumber +
                              index +
                              1}
                          </td>


                          <td className="px-4 py-4 text-sm font-medium text-[#344054]">
                            {
                              item.namaLokasi
                            }
                          </td>


                          {categories.flatMap(
                            (
                              category,
                            ) => [

                              <td
                                key={`${item.lokasiId}-${category.key}-qty`}
                                className="
                                  border-l
                                  border-[#F2F4F7]
                                  px-4
                                  py-4
                                  text-center
                                  text-sm
                                  text-[#344054]
                                "
                              >
                                {
                                  item[
                                    category
                                      .key
                                  ].qty
                                }
                              </td>,

                              <td
                                key={`${item.lokasiId}-${category.key}-rp`}
                                className="
                                  whitespace-nowrap
                                  px-4
                                  py-4
                                  text-right
                                  text-sm
                                  text-[#344054]
                                "
                              >
                                {formatRupiah(
                                  item[
                                    category
                                      .key
                                  ]
                                    .transaksi,
                                )}
                              </td>,

                            ],
                          )}


                          <td
                            className="
                              border-l
                              border-[#F2F4F7]
                              px-4
                              py-4
                              text-center
                              text-sm
                              font-bold
                              text-[#026AA2]
                            "
                          >
                            {
                              totalQty
                            }
                          </td>


                          <td
                            className="
                              whitespace-nowrap
                              px-4
                              py-4
                              text-right
                              text-sm
                              font-bold
                              text-[#0EA5E9]
                            "
                          >
                            {formatRupiah(
                              totalPendapatan,
                            )}
                          </td>

                        </tr>

                      );

                    },
                  )

                ) : (

                  <tr>

                    <td
                      colSpan={24}
                      className="
                        px-4
                        py-16
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Tidak ada data parkir pada periode ini.
                    </td>

                  </tr>

                )}

              </tbody>



              {/* =================================================
                  TOTAL FOOTER
              ================================================= */}

              {filteredData.length >
                0 && (

                <tfoot className="bg-[#F9FAFB]">

                  <tr>

                    <td
                      colSpan={2}
                      className="
                        px-4
                        py-4
                        text-sm
                        font-bold
                        text-[#101828]
                      "
                    >
                      TOTAL
                    </td>


                    {categories.flatMap(
                      (
                        category,
                      ) => {

                        const total =
                          getCategoryTotal(
                            category.key,
                          );


                        return [

                          <td
                            key={`${category.key}-total-qty`}
                            className="
                              border-l
                              border-[#EAECF0]
                              px-4
                              py-4
                              text-center
                              text-sm
                              font-bold
                              text-[#344054]
                            "
                          >
                            {
                              total.qty
                            }
                          </td>,

                          <td
                            key={`${category.key}-total-rp`}
                            className="
                              whitespace-nowrap
                              px-4
                              py-4
                              text-right
                              text-sm
                              font-bold
                              text-[#344054]
                            "
                          >
                            {formatRupiah(
                              total.transaksi,
                            )}
                          </td>,

                        ];

                      },
                    )}


                    <td
                      className="
                        border-l
                        border-[#EAECF0]
                        px-4
                        py-4
                        text-center
                        text-sm
                        font-bold
                        text-[#026AA2]
                      "
                    >
                      {
                        grandTotalQty
                      }
                    </td>


                    <td
                      className="
                        whitespace-nowrap
                        px-4
                        py-4
                        text-right
                        text-base
                        font-bold
                        text-[#0EA5E9]
                      "
                    >
                      {formatRupiah(
                        grandTotalPendapatan,
                      )}
                    </td>

                  </tr>

                </tfoot>

              )}

            </table>

          </div>



          {/* =================================================
              PAGINATION
          ================================================= */}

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
              Halaman{" "}
              {currentPage} dari{" "}
              {totalPages}
            </p>


            <div className="flex items-center gap-2">

              <button
                type="button"
                disabled={
                  currentPage ===
                  1
                }
                onClick={() =>
                  setCurrentPage(
                    (
                      previous,
                    ) =>
                      previous -
                      1,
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
                  bg-white
                  text-[#98A2B3]
                  transition
                  hover:bg-[#F9FAFB]
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                <ChevronLeft
                  size={16}
                />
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
                {
                  currentPage
                }
              </div>


              <button
                type="button"
                disabled={
                  currentPage ===
                  totalPages
                }
                onClick={() =>
                  setCurrentPage(
                    (
                      previous,
                    ) =>
                      previous +
                      1,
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
                  bg-white
                  text-[#98A2B3]
                  transition
                  hover:bg-[#F9FAFB]
                  disabled:cursor-not-allowed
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

    </div>
  );
}