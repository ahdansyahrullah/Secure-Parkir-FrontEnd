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

type ShiftData = {
  id: number;

  tanggal: string;

  shift: string;
  jamMulai: string;
  jamSelesai: string;

  kasir: string;

  cash: number;
  nonCash: number;
};


/* =====================================================
   DUMMY DATA
===================================================== */

const initialData: ShiftData[] = [
  {
    id: 1,
    tanggal: "2025-06-09",

    shift: "SHIFT PAGI",
    jamMulai: "07:00",
    jamSelesai: "13:00",

    kasir: "Kasir01",

    cash: 5700000,
    nonCash: 2800000,
  },

  {
    id: 2,
    tanggal: "2025-06-09",

    shift: "SHIFT SIANG",
    jamMulai: "13:00",
    jamSelesai: "22:00",

    kasir: "Kasir02",

    cash: 8100000,
    nonCash: 4200000,
  },

  {
    id: 3,
    tanggal: "2025-06-08",

    shift: "SHIFT PAGI",
    jamMulai: "07:00",
    jamSelesai: "13:00",

    kasir: "Kasir03",

    cash: 4900000,
    nonCash: 2100000,
  },

  {
    id: 4,
    tanggal: "2025-06-08",

    shift: "SHIFT SIANG",
    jamMulai: "13:00",
    jamSelesai: "22:00",

    kasir: "Kasir01",

    cash: 7600000,
    nonCash: 3400000,
  },

  {
    id: 5,
    tanggal: "2025-06-07",

    shift: "SHIFT MALAM",
    jamMulai: "22:00",
    jamSelesai: "07:00",

    kasir: "Kasir04",

    cash: 3500000,
    nonCash: 1250000,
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


const getTotalShift = (
  item: ShiftData,
): number => {
  return (
    item.cash +
    item.nonCash
  );
};


/* =====================================================
   COMPONENT
===================================================== */

export default function LaporanPerShift() {
  /* =========================
     FILTER
  ========================= */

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
    jamAwal,
    setJamAwal,
  ] = useState(
    "00:00",
  );


  const [
    jamAkhir,
    setJamAkhir,
  ] = useState(
    "23:59",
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
    appliedJamAwal,
    setAppliedJamAwal,
  ] = useState(
    "00:00",
  );


  const [
    appliedJamAkhir,
    setAppliedJamAkhir,
  ] = useState(
    "23:59",
  );


  /* =========================
     SEARCH + PAGINATION
  ========================= */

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
     FILTER DATA
  ===================================================== */

  const filteredData =
    useMemo(() => {
      const keyword =
        search
          .trim()
          .toLowerCase();


      return initialData.filter(
        (item) => {
          const cocokTanggal =
            item.tanggal >=
              appliedTanggalAwal &&
            item.tanggal <=
              appliedTanggalAkhir;


          /*
           * Untuk dummy frontend:
           * Jam dibandingkan berdasarkan jam mulai shift.
           * Nanti backend bisa memakai datetime transaksi asli.
           */
          const cocokJam =
            item.jamMulai >=
              appliedJamAwal &&
            item.jamMulai <=
              appliedJamAkhir;


          const cocokSearch =
            !keyword ||
            item.tanggal
              .toLowerCase()
              .includes(
                keyword,
              ) ||
            item.shift
              .toLowerCase()
              .includes(
                keyword,
              ) ||
            item.kasir
              .toLowerCase()
              .includes(
                keyword,
              );


          return (
            cocokTanggal &&
            cocokJam &&
            cocokSearch
          );
        },
      );
    }, [
      search,
      appliedTanggalAwal,
      appliedTanggalAkhir,
      appliedJamAwal,
      appliedJamAkhir,
    ]);


  /* =====================================================
     TOTAL
  ===================================================== */

  const totalCash =
    filteredData.reduce(
      (
        total,
        item,
      ) =>
        total +
        item.cash,
      0,
    );


  const totalNonCash =
    filteredData.reduce(
      (
        total,
        item,
      ) =>
        total +
        item.nonCash,
      0,
    );


  const grandTotal =
    totalCash +
    totalNonCash;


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
    appliedJamAwal,
    appliedJamAkhir,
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

    setAppliedJamAwal(
      jamAwal,
    );

    setAppliedJamAkhir(
      jamAkhir,
    );

    setCurrentPage(1);
  };


  const handlePrint = () => {
    window.print();
  };


  const handleExport = () => {
    const headers = [
      "No",
      "Tanggal",
      "Shift",
      "Jam Mulai",
      "Jam Selesai",
      "Kasir",
      "Cash",
      "Non Cash",
      "Total",
    ];


    const rows: (
      | string
      | number
    )[][] =
      filteredData.map(
        (
          item,
          index,
        ) => [
          index + 1,

          item.tanggal,

          item.shift,

          item.jamMulai,

          item.jamSelesai,

          item.kasir,

          item.cash,

          item.nonCash,

          getTotalShift(
            item,
          ),
        ],
      );


    rows.push([
      "",
      "",
      "",
      "",
      "",
      "TOTAL",

      totalCash,

      totalNonCash,

      grandTotal,
    ]);


    const escapeCSV = (
      value:
        | string
        | number,
    ) =>
      `"${String(
        value,
      ).replace(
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
      `laporan-per-shift-${appliedTanggalAwal}-${appliedTanggalAkhir}.csv`;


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
          Laporan › Laporan Per Shift
        </p>


        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Laporan Total Shift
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

          {/* TANGGAL AWAL */}

          <div>

            <label className="mb-2 block text-xs font-medium text-[#667085]">
              Tanggal Awal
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


          {/* JAM AWAL */}

          <div>

            <label className="mb-2 block text-xs font-medium text-[#667085]">
              Jam Awal
            </label>


            <input
              type="time"
              value={
                jamAwal
              }
              onChange={(
                event,
              ) =>
                setJamAwal(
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
              "
            />

          </div>


          {/* TANGGAL AKHIR */}

          <div>

            <label className="mb-2 block text-xs font-medium text-[#667085]">
              Tanggal Akhir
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


          {/* JAM AKHIR */}

          <div>

            <label className="mb-2 block text-xs font-medium text-[#667085]">
              Jam Akhir
            </label>


            <input
              type="time"
              value={
                jamAkhir
              }
              onChange={(
                event,
              ) =>
                setJamAkhir(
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
              "
            />

          </div>


          {/* TAMPIL DATA */}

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

          {/* HEADER */}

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
                Laporan Shift
              </h2>


              <p className="mt-1 text-xs text-[#98A2B3]">
                {formatTanggal(
                  appliedTanggalAwal,
                )}
                {" "}
                {appliedJamAwal}
                {" – "}
                {formatTanggal(
                  appliedTanggalAkhir,
                )}
                {" "}
                {appliedJamAkhir}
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
                  value={
                    search
                  }
                  onChange={(
                    event,
                  ) =>
                    setSearch(
                      event.target
                        .value,
                    )
                  }
                  placeholder="Cari shift / kasir..."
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
                data
              </span>

            </div>

          </div>



          {/* =================================================
              TABLE
          ================================================= */}

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1050px]">

              <thead className="bg-[#F9FAFB]">

                <tr>

                  <th className="w-14 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    No
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Tanggal
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Shift
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Kasir
                  </th>


                  <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                    Cash
                  </th>


                  <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                    Non Cash
                  </th>


                  <th className="px-4 py-4 text-right text-xs font-semibold text-[#344054]">
                    Total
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
                    ) => (

                      <tr
                        key={
                          item.id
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


                        <td className="whitespace-nowrap px-4 py-4 text-sm text-[#344054]">
                          {
                            item.tanggal
                          }
                        </td>


                        <td className="px-4 py-4">

                          <p className="text-sm font-medium text-[#344054]">
                            {
                              item.shift
                            }
                          </p>


                          <p className="mt-1 text-xs text-[#98A2B3]">
                            {
                              item.jamMulai
                            }
                            {" – "}
                            {
                              item.jamSelesai
                            }
                          </p>

                        </td>


                        <td className="px-4 py-4 text-sm text-[#344054]">
                          {
                            item.kasir
                          }
                        </td>


                        <td className="whitespace-nowrap px-4 py-4 text-right text-sm text-[#344054]">
                          {formatRupiah(
                            item.cash,
                          )}
                        </td>


                        <td className="whitespace-nowrap px-4 py-4 text-right text-sm text-[#344054]">
                          {formatRupiah(
                            item.nonCash,
                          )}
                        </td>


                        <td className="whitespace-nowrap px-4 py-4 text-right text-sm font-bold text-[#0EA5E9]">
                          {formatRupiah(
                            getTotalShift(
                              item,
                            ),
                          )}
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
                      Tidak ada data shift pada periode ini.
                    </td>

                  </tr>

                )}

              </tbody>



              {/* =================================================
                  TOTAL
              ================================================= */}

              {filteredData.length >
                0 && (

                <tfoot className="bg-[#F9FAFB]">

                  <tr>

                    <td
                      colSpan={4}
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


                    <td className="whitespace-nowrap px-4 py-4 text-right text-sm font-bold text-[#344054]">
                      {formatRupiah(
                        totalCash,
                      )}
                    </td>


                    <td className="whitespace-nowrap px-4 py-4 text-right text-sm font-bold text-[#344054]">
                      {formatRupiah(
                        totalNonCash,
                      )}
                    </td>


                    <td className="whitespace-nowrap px-4 py-4 text-right text-base font-bold text-[#0EA5E9]">
                      {formatRupiah(
                        grandTotal,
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