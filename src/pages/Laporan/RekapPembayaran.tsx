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
   TYPE
===================================================== */

type RekapPembayaranData = {
  id: number;

  jenisKendaraan: string;

  cash: number;
  eMoney: number;
  flazz: number;
  brizzi: number;
  tapcash: number;
  linkAja: number;
};


/* =====================================================
   DUMMY DATA
===================================================== */

const initialData: RekapPembayaranData[] = [
  {
    id: 1,
    jenisKendaraan: "MOTOR",

    cash: 2760000,
    eMoney: 500000,
    flazz: 0,
    brizzi: 0,
    tapcash: 0,
    linkAja: 0,
  },
  {
    id: 2,
    jenisKendaraan: "MOBIL",

    cash: 8500000,
    eMoney: 1200000,
    flazz: 300000,
    brizzi: 0,
    tapcash: 0,
    linkAja: 0,
  },
  {
    id: 3,
    jenisKendaraan: "VALET",

    cash: 1250000,
    eMoney: 250000,
    flazz: 100000,
    brizzi: 50000,
    tapcash: 0,
    linkAja: 0,
  },
  {
    id: 4,
    jenisKendaraan: "MOTOR_INAP",

    cash: 600000,
    eMoney: 100000,
    flazz: 0,
    brizzi: 0,
    tapcash: 50000,
    linkAja: 0,
  },
  {
    id: 5,
    jenisKendaraan: "MOBIL_INAP",

    cash: 1500000,
    eMoney: 400000,
    flazz: 200000,
    brizzi: 100000,
    tapcash: 100000,
    linkAja: 50000,
  },
];


/* =====================================================
   HELPER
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


const getTotalPembayaran = (
  item: RekapPembayaranData,
) => {
  return (
    item.cash +
    item.eMoney +
    item.flazz +
    item.brizzi +
    item.tapcash +
    item.linkAja
  );
};


/* =====================================================
   COMPONENT
===================================================== */

export default function RekapPembayaran() {
  const [data] =
    useState<RekapPembayaranData[]>(
      initialData,
    );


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


  /* =========================
     FILTERED DATA
  ========================= */

  const filteredData =
    useMemo(() => {
      const keyword =
        search
          .trim()
          .toLowerCase();

      if (!keyword) {
        return data;
      }

      return data.filter(
        (item) =>
          item.jenisKendaraan
            .toLowerCase()
            .includes(
              keyword,
            ),
      );
    }, [
      data,
      search,
    ]);


  /* =========================
     PAGINATION
  ========================= */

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


  /* =========================
     TOTAL
  ========================= */

  const totalCash =
    filteredData.reduce(
      (total, item) =>
        total +
        item.cash,
      0,
    );


  const totalEMoney =
    filteredData.reduce(
      (total, item) =>
        total +
        item.eMoney,
      0,
    );


  const totalFlazz =
    filteredData.reduce(
      (total, item) =>
        total +
        item.flazz,
      0,
    );


  const totalBrizzi =
    filteredData.reduce(
      (total, item) =>
        total +
        item.brizzi,
      0,
    );


  const totalTapcash =
    filteredData.reduce(
      (total, item) =>
        total +
        item.tapcash,
      0,
    );


  const totalLinkAja =
    filteredData.reduce(
      (total, item) =>
        total +
        item.linkAja,
      0,
    );


  const grandTotal =
    totalCash +
    totalEMoney +
    totalFlazz +
    totalBrizzi +
    totalTapcash +
    totalLinkAja;


  /* =========================
     ACTION
  ========================= */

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
      "Jenis Kendaraan",
      "Uang Cash",
      "E-Money",
      "Flazz",
      "Brizzi",
      "Tapcash",
      "Link Aja",
      "Total",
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
        ) => [
          index + 1,

          item.jenisKendaraan,

          item.cash,
          item.eMoney,
          item.flazz,
          item.brizzi,
          item.tapcash,
          item.linkAja,

          getTotalPembayaran(
            item,
          ),
        ],
      );


    rows.push([
      "",
      "TOTAL",

      totalCash,
      totalEMoney,
      totalFlazz,
      totalBrizzi,
      totalTapcash,
      totalLinkAja,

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
      `rekap-pembayaran-${appliedTanggalAwal}-${appliedTanggalAkhir}.csv`;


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

        {/* =========================
            HEADER
        ========================= */}

        <p className="text-sm text-[#98A2B3]">
          Laporan › Rekap Pembayaran
        </p>


        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Laporan Rekap Pembayaran
        </h1>



        {/* =========================
            FILTER
        ========================= */}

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

          {/* MULAI TANGGAL */}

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


          {/* SAMPAI TANGGAL */}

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


          {/* EXPORT */}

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



        {/* =========================
            TABLE CARD
        ========================= */}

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
                Rekap Pembayaran
              </h2>

              <p className="mt-1 text-xs text-[#98A2B3]">
                {appliedTanggalAwal}
                {" – "}
                {appliedTanggalAkhir}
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



          {/* =========================
              SEARCH
          ========================= */}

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
                  outline-none
                "
              >
                <option
                  value={10}
                >
                  10
                </option>

                <option
                  value={25}
                >
                  25
                </option>

                <option
                  value={50}
                >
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
                  placeholder="Cari data..."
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
                    focus:ring-2
                    focus:ring-[#0EA5E9]/10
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



          {/* =========================
              TABLE
          ========================= */}

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1100px]">

              <thead className="bg-[#F9FAFB]">

                <tr>

                  <th className="w-16 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    No
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Jenis Kendaraan
                  </th>


                  <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                    Uang Cash
                  </th>


                  <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                    E-Money
                  </th>


                  <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                    Flazz
                  </th>


                  <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                    Brizzi
                  </th>


                  <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                    Tapcash
                  </th>


                  <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                    Link Aja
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


                        <td className="px-4 py-4 text-sm font-medium text-[#344054]">
                          {
                            item.jenisKendaraan
                          }
                        </td>


                        <td className="whitespace-nowrap px-4 py-4 text-right text-sm text-[#344054]">
                          {formatRupiah(
                            item.cash,
                          )}
                        </td>


                        <td className="whitespace-nowrap px-4 py-4 text-right text-sm text-[#344054]">
                          {formatRupiah(
                            item.eMoney,
                          )}
                        </td>


                        <td className="whitespace-nowrap px-4 py-4 text-right text-sm text-[#344054]">
                          {formatRupiah(
                            item.flazz,
                          )}
                        </td>


                        <td className="whitespace-nowrap px-4 py-4 text-right text-sm text-[#344054]">
                          {formatRupiah(
                            item.brizzi,
                          )}
                        </td>


                        <td className="whitespace-nowrap px-4 py-4 text-right text-sm text-[#344054]">
                          {formatRupiah(
                            item.tapcash,
                          )}
                        </td>


                        <td className="whitespace-nowrap px-4 py-4 text-right text-sm text-[#344054]">
                          {formatRupiah(
                            item.linkAja,
                          )}
                        </td>


                        <td className="whitespace-nowrap px-4 py-4 text-right text-sm font-bold text-[#0EA5E9]">
                          {formatRupiah(
                            getTotalPembayaran(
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
                      colSpan={
                        9
                      }
                      className="
                        px-4
                        py-16
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Tidak ada data pembayaran.
                    </td>

                  </tr>

                )}

              </tbody>



              {/* =========================
                  TOTAL FOOTER
              ========================= */}

              {filteredData.length >
                0 && (

                <tfoot className="bg-[#F9FAFB]">

                  <tr>

                    <td
                      colSpan={
                        2
                      }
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


                    <td className="px-4 py-4 text-right text-sm font-bold text-[#344054]">
                      {formatRupiah(
                        totalCash,
                      )}
                    </td>


                    <td className="px-4 py-4 text-right text-sm font-bold text-[#344054]">
                      {formatRupiah(
                        totalEMoney,
                      )}
                    </td>


                    <td className="px-4 py-4 text-right text-sm font-bold text-[#344054]">
                      {formatRupiah(
                        totalFlazz,
                      )}
                    </td>


                    <td className="px-4 py-4 text-right text-sm font-bold text-[#344054]">
                      {formatRupiah(
                        totalBrizzi,
                      )}
                    </td>


                    <td className="px-4 py-4 text-right text-sm font-bold text-[#344054]">
                      {formatRupiah(
                        totalTapcash,
                      )}
                    </td>


                    <td className="px-4 py-4 text-right text-sm font-bold text-[#344054]">
                      {formatRupiah(
                        totalLinkAja,
                      )}
                    </td>


                    <td className="px-4 py-4 text-right text-base font-bold text-[#0EA5E9]">
                      {formatRupiah(
                        grandTotal,
                      )}
                    </td>

                  </tr>

                </tfoot>

              )}

            </table>

          </div>



          {/* =========================
              PAGINATION
          ========================= */}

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