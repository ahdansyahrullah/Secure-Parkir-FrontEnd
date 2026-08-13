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

type DetailParkirData = {
  id: number;
  kodeTrx: string;
  noPolisi: string;
  jenisKendaraan: string;

  tanggalMasuk: string;
  tanggalKeluar: string | null;

  lokasi: string;

  totalTransaksi: number;
};


/* =====================================================
   DUMMY DATA
===================================================== */

const initialData: DetailParkirData[] = [
  {
    id: 1,
    kodeTrx: "TRX001",
    noPolisi: "B 1234 ABC",
    jenisKendaraan: "MOTOR",

    tanggalMasuk:
      "2025-06-09T08:15:00",

    tanggalKeluar:
      "2025-06-09T10:20:00",

    lokasi:
      "Putra Perwira Sejati",

    totalTransaksi: 5000,
  },

  {
    id: 2,
    kodeTrx: "TRX002",
    noPolisi: "B 5678 DEF",
    jenisKendaraan: "MOBIL",

    tanggalMasuk:
      "2025-06-09T09:00:00",

    tanggalKeluar:
      "2025-06-09T13:30:00",

    lokasi:
      "Putra Perwira Sejati",

    totalTransaksi: 23000,
  },

  {
    id: 3,
    kodeTrx: "TRX003",
    noPolisi: "B 9999 GHI",
    jenisKendaraan: "MOTOR",

    tanggalMasuk:
      "2025-06-09T07:45:00",

    tanggalKeluar: null,

    lokasi:
      "Putra Perwira Sejati",

    totalTransaksi: 0,
  },

  {
    id: 4,
    kodeTrx: "TRX004",
    noPolisi: "B 8821 KLM",
    jenisKendaraan: "MOBIL",

    tanggalMasuk:
      "2025-06-08T15:20:00",

    tanggalKeluar:
      "2025-06-08T18:40:00",

    lokasi:
      "PPS Sudirman",

    totalTransaksi: 18000,
  },

  {
    id: 5,
    kodeTrx: "TRX005",
    noPolisi: "B 4421 XYZ",
    jenisKendaraan: "VALET",

    tanggalMasuk:
      "2025-06-07T11:10:00",

    tanggalKeluar:
      "2025-06-07T14:25:00",

    lokasi:
      "PPS Kemang",

    totalTransaksi: 25000,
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


const formatDateTime = (
  value: string,
): string => {
  const date =
    new Date(value);

  const year =
    date.getFullYear();

  const month =
    String(
      date.getMonth() + 1,
    ).padStart(2, "0");

  const day =
    String(
      date.getDate(),
    ).padStart(2, "0");

  const hour =
    String(
      date.getHours(),
    ).padStart(2, "0");

  const minute =
    String(
      date.getMinutes(),
    ).padStart(2, "0");


  return `${year}-${month}-${day} ${hour}:${minute}`;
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


const getTanggalOnly = (
  value: string,
) => {
  return value.substring(
    0,
    10,
  );
};


const hitungDurasi = (
  tanggalMasuk: string,
  tanggalKeluar: string | null,
): string => {
  if (!tanggalKeluar) {
    return "Masih parkir";
  }


  const masuk =
    new Date(
      tanggalMasuk,
    ).getTime();

  const keluar =
    new Date(
      tanggalKeluar,
    ).getTime();


  const totalMenit =
    Math.max(
      0,
      Math.floor(
        (keluar - masuk) /
          60000,
      ),
    );


  const hari =
    Math.floor(
      totalMenit /
        1440,
    );


  const jam =
    Math.floor(
      (totalMenit % 1440) /
        60,
    );


  const menit =
    totalMenit % 60;


  const result: string[] =
    [];


  if (hari > 0) {
    result.push(
      `${hari}h`,
    );
  }


  if (jam > 0) {
    result.push(
      `${jam}j`,
    );
  }


  if (
    menit > 0 ||
    result.length === 0
  ) {
    result.push(
      `${menit}m`,
    );
  }


  return result.join(" ");
};


/* =====================================================
   COMPONENT
===================================================== */

export default function DetailDataParkir() {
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
    lokasi,
    setLokasi,
  ] = useState(
    "Semua Lokasi",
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
    appliedLokasi,
    setAppliedLokasi,
  ] = useState(
    "Semua Lokasi",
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
          const tanggal =
            getTanggalOnly(
              item.tanggalMasuk,
            );


          const cocokTanggal =
            tanggal >=
              appliedTanggalAwal &&
            tanggal <=
              appliedTanggalAkhir;


          const cocokLokasi =
            appliedLokasi ===
              "Semua Lokasi" ||
            item.lokasi ===
              appliedLokasi;


          const cocokSearch =
            !keyword ||
            item.kodeTrx
              .toLowerCase()
              .includes(
                keyword,
              ) ||
            item.noPolisi
              .toLowerCase()
              .includes(
                keyword,
              ) ||
            item.jenisKendaraan
              .toLowerCase()
              .includes(
                keyword,
              ) ||
            item.lokasi
              .toLowerCase()
              .includes(
                keyword,
              );


          return (
            cocokTanggal &&
            cocokLokasi &&
            cocokSearch
          );
        },
      );
    }, [
      search,
      appliedTanggalAwal,
      appliedTanggalAkhir,
      appliedLokasi,
    ]);


  /* =====================================================
     TOTAL
  ===================================================== */

  const totalTransaksi =
    filteredData.reduce(
      (
        total,
        item,
      ) =>
        total +
        item.totalTransaksi,
      0,
    );


  const kendaraanMasihParkir =
    filteredData.filter(
      (item) =>
        !item.tanggalKeluar,
    ).length;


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
    appliedLokasi,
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

    setAppliedLokasi(
      lokasi,
    );

    setCurrentPage(1);
  };


  const handlePrint = () => {
    window.print();
  };


  const handleExport = () => {
    const headers = [
      "No",
      "Kode TRX",
      "No Polisi",
      "Jenis Kendaraan",
      "Tanggal Masuk",
      "Tanggal Keluar",
      "Durasi",
      "Lokasi",
      "Total Transaksi",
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

          item.kodeTrx,

          item.noPolisi,

          item.jenisKendaraan,

          formatDateTime(
            item.tanggalMasuk,
          ),

          item.tanggalKeluar
            ? formatDateTime(
                item.tanggalKeluar,
              )
            : "-",

          hitungDurasi(
            item.tanggalMasuk,
            item.tanggalKeluar,
          ),

          item.lokasi,

          item.totalTransaksi,
        ],
      );


    rows.push([
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "TOTAL",
      totalTransaksi,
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
      `detail-data-parkir-${appliedTanggalAwal}-${appliedTanggalAkhir}.csv`;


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
          Laporan › Detail Data Parkir
        </p>


        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Laporan Detail Transaksi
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


          {/* TANGGAL AKHIR */}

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


          {/* LOKASI */}

          <div>

            <label className="mb-2 block text-xs font-medium text-[#667085]">
              Lokasi Parkir
            </label>


            <select
              value={
                lokasi
              }
              onChange={(
                event,
              ) =>
                setLokasi(
                  event.target
                    .value,
                )
              }
              className="
                min-w-[210px]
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


              <option value="Putra Perwira Sejati">
                Putra Perwira Sejati
              </option>


              <option value="PPS Sudirman">
                PPS Sudirman
              </option>


              <option value="PPS Kemang">
                PPS Kemang
              </option>

            </select>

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
                Detail Transaksi
              </h2>


              <p className="mt-1 text-xs text-[#98A2B3]">
                {formatTanggal(
                  appliedTanggalAwal,
                )}
                {" – "}
                {formatTanggal(
                  appliedTanggalAkhir,
                )}
                {" · "}
                {appliedLokasi}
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
              SEARCH + INFO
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

            <table className="w-full min-w-[1200px]">

              <thead className="bg-[#F9FAFB]">

                <tr>

                  <th className="w-14 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    No
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Kode TRX
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    No Polisi
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Jenis Kendaraan
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Tanggal Masuk
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Tanggal Keluar
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Durasi
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Lokasi
                  </th>


                  <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                    Total Transaksi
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

                      const masihParkir =
                        !item.tanggalKeluar;


                      return (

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


                          <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-[#344054]">
                            {
                              item.kodeTrx
                            }
                          </td>


                          <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-[#344054]">
                            {
                              item.noPolisi
                            }
                          </td>


                          <td className="px-4 py-4 text-sm text-[#344054]">
                            {
                              item.jenisKendaraan
                            }
                          </td>


                          <td className="whitespace-nowrap px-4 py-4 text-sm text-[#344054]">
                            {formatDateTime(
                              item.tanggalMasuk,
                            )}
                          </td>


                          <td className="whitespace-nowrap px-4 py-4 text-sm text-[#344054]">

                            {item.tanggalKeluar
                              ? formatDateTime(
                                  item.tanggalKeluar,
                                )
                              : (
                                <span
                                  className="
                                    rounded-full
                                    bg-[#FFFAEB]
                                    px-2.5
                                    py-1
                                    text-xs
                                    font-medium
                                    text-[#B54708]
                                  "
                                >
                                  Belum Keluar
                                </span>
                              )}

                          </td>


                          <td className="whitespace-nowrap px-4 py-4">

                            <span
                              className={
                                masihParkir
                                  ? "text-sm font-medium text-[#F79009]"
                                  : "text-sm text-[#344054]"
                              }
                            >
                              {hitungDurasi(
                                item.tanggalMasuk,
                                item.tanggalKeluar,
                              )}
                            </span>

                          </td>


                          <td className="whitespace-nowrap px-4 py-4 text-sm text-[#344054]">
                            {
                              item.lokasi
                            }
                          </td>


                          <td className="whitespace-nowrap px-4 py-4 text-right text-sm font-semibold text-[#101828]">

                            {masihParkir
                              ? "-"
                              : formatRupiah(
                                  item.totalTransaksi,
                                )}

                          </td>

                        </tr>

                      );

                    },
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
                      Tidak ada data transaksi parkir pada periode ini.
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
                      colSpan={6}
                      className="
                        px-4
                        py-4
                        text-sm
                        font-bold
                        text-[#101828]
                      "
                    >
                      TOTAL KESELURUHAN
                    </td>


                    <td className="px-4 py-4 text-sm font-medium text-[#B54708]">
                      {
                        kendaraanMasihParkir
                      }{" "}
                      masih parkir
                    </td>


                    <td />


                    <td className="whitespace-nowrap px-4 py-4 text-right text-base font-bold text-[#0EA5E9]">
                      {formatRupiah(
                        totalTransaksi,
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