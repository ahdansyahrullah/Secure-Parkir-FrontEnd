import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Download,
  Printer,
  Search,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";


/* =====================================================
   TYPES
===================================================== */

type JenisKendaraan =
  | "MOTOR"
  | "MOBIL"
  | "BUS/BOX/TRUK";


type ParkingDurationRecord = {
  id: number;
  tanggal: string;
  lokasi: string;
  jenisKendaraan: JenisKendaraan;

  /*
   * Lama parkir dalam menit
   */
  durasiMenit: number;

  /*
   * Banyak kendaraan dengan durasi tersebut.
   * Nanti saat backend bisa berasal dari hasil aggregate.
   */
  jumlahKendaraan: number;
};


type DurationBucket = {
  id: number;
  label: string;
  min: number;
  max: number | null;
};


type DistribusiRow = {
  id: number;
  label: string;

  motor: number;
  mobil: number;
  busBoxTruk: number;

  total: number;
};


type RataRataRow = {
  id: number;
  jenisKendaraan: JenisKendaraan;

  totalKendaraan: number;

  totalDurasiMenit: number;

  rataRataMenit: number;
};


type ActiveTab =
  | "distribusi"
  | "rata-rata";


/* =====================================================
   DURATION BUCKET
===================================================== */

const durationBuckets: DurationBucket[] = [
  {
    id: 1,
    label: "Lama Parkir < 1 jam",
    min: 0,
    max: 60,
  },
  {
    id: 2,
    label: "Lama Parkir 1-2 jam",
    min: 60,
    max: 120,
  },
  {
    id: 3,
    label: "Lama Parkir 2-4 jam",
    min: 120,
    max: 240,
  },
  {
    id: 4,
    label: "Lama Parkir > 4 jam",
    min: 240,
    max: null,
  },
];


/* =====================================================
   DUMMY DATA
===================================================== */

const initialData: ParkingDurationRecord[] = [
  /* =====================
     PUTRA PERWIRA SEJATI
  ===================== */

  {
    id: 1,
    tanggal: "2025-06-01",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOTOR",
    durasiMenit: 35,
    jumlahKendaraan: 20,
  },
  {
    id: 2,
    tanggal: "2025-06-01",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOTOR",
    durasiMenit: 90,
    jumlahKendaraan: 18,
  },
  {
    id: 3,
    tanggal: "2025-06-01",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOTOR",
    durasiMenit: 180,
    jumlahKendaraan: 10,
  },
  {
    id: 4,
    tanggal: "2025-06-01",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOTOR",
    durasiMenit: 300,
    jumlahKendaraan: 5,
  },

  {
    id: 5,
    tanggal: "2025-06-02",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOTOR",
    durasiMenit: 40,
    jumlahKendaraan: 25,
  },
  {
    id: 6,
    tanggal: "2025-06-02",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOTOR",
    durasiMenit: 100,
    jumlahKendaraan: 20,
  },
  {
    id: 7,
    tanggal: "2025-06-02",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOTOR",
    durasiMenit: 200,
    jumlahKendaraan: 12,
  },
  {
    id: 8,
    tanggal: "2025-06-02",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOTOR",
    durasiMenit: 330,
    jumlahKendaraan: 10,
  },


  /* MOBIL */

  {
    id: 9,
    tanggal: "2025-06-01",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOBIL",
    durasiMenit: 45,
    jumlahKendaraan: 15,
  },
  {
    id: 10,
    tanggal: "2025-06-01",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOBIL",
    durasiMenit: 105,
    jumlahKendaraan: 13,
  },
  {
    id: 11,
    tanggal: "2025-06-01",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOBIL",
    durasiMenit: 210,
    jumlahKendaraan: 8,
  },
  {
    id: 12,
    tanggal: "2025-06-01",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOBIL",
    durasiMenit: 360,
    jumlahKendaraan: 3,
  },

  {
    id: 13,
    tanggal: "2025-06-02",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOBIL",
    durasiMenit: 50,
    jumlahKendaraan: 17,
  },
  {
    id: 14,
    tanggal: "2025-06-02",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOBIL",
    durasiMenit: 110,
    jumlahKendaraan: 15,
  },
  {
    id: 15,
    tanggal: "2025-06-02",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOBIL",
    durasiMenit: 190,
    jumlahKendaraan: 10,
  },
  {
    id: 16,
    tanggal: "2025-06-02",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "MOBIL",
    durasiMenit: 310,
    jumlahKendaraan: 4,
  },


  /* BUS / BOX / TRUK */

  {
    id: 17,
    tanggal: "2025-06-01",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "BUS/BOX/TRUK",
    durasiMenit: 55,
    jumlahKendaraan: 4,
  },
  {
    id: 18,
    tanggal: "2025-06-01",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "BUS/BOX/TRUK",
    durasiMenit: 115,
    jumlahKendaraan: 3,
  },
  {
    id: 19,
    tanggal: "2025-06-01",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "BUS/BOX/TRUK",
    durasiMenit: 220,
    jumlahKendaraan: 2,
  },
  {
    id: 20,
    tanggal: "2025-06-01",
    lokasi: "Putra Perwira Sejati",
    jenisKendaraan: "BUS/BOX/TRUK",
    durasiMenit: 420,
    jumlahKendaraan: 2,
  },


  /* =====================
     PPS SUDIRMAN
  ===================== */

  {
    id: 21,
    tanggal: "2025-06-03",
    lokasi: "PPS Sudirman",
    jenisKendaraan: "MOTOR",
    durasiMenit: 42,
    jumlahKendaraan: 18,
  },
  {
    id: 22,
    tanggal: "2025-06-03",
    lokasi: "PPS Sudirman",
    jenisKendaraan: "MOTOR",
    durasiMenit: 95,
    jumlahKendaraan: 14,
  },
  {
    id: 23,
    tanggal: "2025-06-03",
    lokasi: "PPS Sudirman",
    jenisKendaraan: "MOTOR",
    durasiMenit: 165,
    jumlahKendaraan: 8,
  },
  {
    id: 24,
    tanggal: "2025-06-03",
    lokasi: "PPS Sudirman",
    jenisKendaraan: "MOTOR",
    durasiMenit: 280,
    jumlahKendaraan: 4,
  },

  {
    id: 25,
    tanggal: "2025-06-03",
    lokasi: "PPS Sudirman",
    jenisKendaraan: "MOBIL",
    durasiMenit: 50,
    jumlahKendaraan: 14,
  },
  {
    id: 26,
    tanggal: "2025-06-03",
    lokasi: "PPS Sudirman",
    jenisKendaraan: "MOBIL",
    durasiMenit: 110,
    jumlahKendaraan: 11,
  },
  {
    id: 27,
    tanggal: "2025-06-03",
    lokasi: "PPS Sudirman",
    jenisKendaraan: "MOBIL",
    durasiMenit: 195,
    jumlahKendaraan: 7,
  },
  {
    id: 28,
    tanggal: "2025-06-03",
    lokasi: "PPS Sudirman",
    jenisKendaraan: "MOBIL",
    durasiMenit: 320,
    jumlahKendaraan: 3,
  },

  {
    id: 29,
    tanggal: "2025-06-03",
    lokasi: "PPS Sudirman",
    jenisKendaraan: "BUS/BOX/TRUK",
    durasiMenit: 130,
    jumlahKendaraan: 3,
  },
  {
    id: 30,
    tanggal: "2025-06-03",
    lokasi: "PPS Sudirman",
    jenisKendaraan: "BUS/BOX/TRUK",
    durasiMenit: 390,
    jumlahKendaraan: 2,
  },
];


/* =====================================================
   HELPERS
===================================================== */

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


const formatDurasi = (
  totalMenit: number,
): string => {
  if (
    !Number.isFinite(
      totalMenit,
    ) ||
    totalMenit <= 0
  ) {
    return "0m";
  }

  const hari =
    Math.floor(
      totalMenit /
        1440,
    );

  const jam =
    Math.floor(
      (totalMenit %
        1440) /
        60,
    );

  const menit =
    Math.round(
      totalMenit % 60,
    );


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


const isInsideBucket = (
  durasi: number,
  bucket: DurationBucket,
): boolean => {
  if (
    bucket.max === null
  ) {
    return (
      durasi >=
      bucket.min
    );
  }


  return (
    durasi >=
      bucket.min &&
    durasi <
      bucket.max
  );
};


/* =====================================================
   COMPONENT
===================================================== */

export default function AnalisisLamaParkir() {
  /* =========================
     TAB
  ========================= */

  const [
    activeTab,
    setActiveTab,
  ] =
    useState<ActiveTab>(
      "distribusi",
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
     BASE FILTERED DATA
  ===================================================== */

  const filteredRawData =
    useMemo(() => {
      return initialData.filter(
        (item) => {
          const cocokTanggal =
            item.tanggal >=
              appliedTanggalAwal &&
            item.tanggal <=
              appliedTanggalAkhir;


          const cocokLokasi =
            appliedLokasi ===
              "Semua Lokasi" ||
            item.lokasi ===
              appliedLokasi;


          return (
            cocokTanggal &&
            cocokLokasi
          );
        },
      );
    }, [
      appliedTanggalAwal,
      appliedTanggalAkhir,
      appliedLokasi,
    ]);


  /* =====================================================
     DISTRIBUSI LAMA PARKIR
  ===================================================== */

  const distribusiData =
    useMemo<
      DistribusiRow[]
    >(() => {
      return durationBuckets.map(
        (bucket) => {
          const motor =
            filteredRawData
              .filter(
                (item) =>
                  item.jenisKendaraan ===
                    "MOTOR" &&
                  isInsideBucket(
                    item.durasiMenit,
                    bucket,
                  ),
              )
              .reduce(
                (
                  total,
                  item,
                ) =>
                  total +
                  item.jumlahKendaraan,
                0,
              );


          const mobil =
            filteredRawData
              .filter(
                (item) =>
                  item.jenisKendaraan ===
                    "MOBIL" &&
                  isInsideBucket(
                    item.durasiMenit,
                    bucket,
                  ),
              )
              .reduce(
                (
                  total,
                  item,
                ) =>
                  total +
                  item.jumlahKendaraan,
                0,
              );


          const busBoxTruk =
            filteredRawData
              .filter(
                (item) =>
                  item.jenisKendaraan ===
                    "BUS/BOX/TRUK" &&
                  isInsideBucket(
                    item.durasiMenit,
                    bucket,
                  ),
              )
              .reduce(
                (
                  total,
                  item,
                ) =>
                  total +
                  item.jumlahKendaraan,
                0,
              );


          return {
            id:
              bucket.id,

            label:
              bucket.label,

            motor,

            mobil,

            busBoxTruk,

            total:
              motor +
              mobil +
              busBoxTruk,
          };
        },
      );
    }, [
      filteredRawData,
    ]);


  /* =====================================================
     RATA-RATA LAMA PARKIR
  ===================================================== */

  const rataRataData =
    useMemo<
      RataRataRow[]
    >(() => {
      const kendaraan: JenisKendaraan[] =
        [
          "MOTOR",
          "MOBIL",
          "BUS/BOX/TRUK",
        ];


      return kendaraan.map(
        (
          jenisKendaraan,
          index,
        ) => {
          const records =
            filteredRawData.filter(
              (item) =>
                item.jenisKendaraan ===
                jenisKendaraan,
            );


          const totalKendaraan =
            records.reduce(
              (
                total,
                item,
              ) =>
                total +
                item.jumlahKendaraan,
              0,
            );


          const totalDurasiMenit =
            records.reduce(
              (
                total,
                item,
              ) =>
                total +
                item.durasiMenit *
                  item.jumlahKendaraan,
              0,
            );


          const rataRataMenit =
            totalKendaraan >
            0
              ? totalDurasiMenit /
                totalKendaraan
              : 0;


          return {
            id:
              index + 1,

            jenisKendaraan,

            totalKendaraan,

            totalDurasiMenit,

            rataRataMenit,
          };
        },
      );
    }, [
      filteredRawData,
    ]);


  /* =====================================================
     SEARCH TAB
  ===================================================== */

  const activeData =
    useMemo(() => {
      const keyword =
        search
          .trim()
          .toLowerCase();


      if (
        activeTab ===
        "distribusi"
      ) {
        if (!keyword) {
          return distribusiData;
        }


        return distribusiData.filter(
          (item) =>
            item.label
              .toLowerCase()
              .includes(
                keyword,
              ),
        );
      }


      if (!keyword) {
        return rataRataData;
      }


      return rataRataData.filter(
        (item) =>
          item.jenisKendaraan
            .toLowerCase()
            .includes(
              keyword,
            ),
      );
    }, [
      activeTab,
      search,
      distribusiData,
      rataRataData,
    ]);


  /* =====================================================
     SUMMARY
  ===================================================== */

  const totalKendaraan =
    filteredRawData.reduce(
      (
        total,
        item,
      ) =>
        total +
        item.jumlahKendaraan,
      0,
    );


  const totalDurasiKeseluruhan =
    filteredRawData.reduce(
      (
        total,
        item,
      ) =>
        total +
        item.durasiMenit *
          item.jumlahKendaraan,
      0,
    );


  const rataRataKeseluruhan =
    totalKendaraan >
    0
      ? totalDurasiKeseluruhan /
        totalKendaraan
      : 0;


  const bucketTerbanyak =
    distribusiData.reduce(
      (
        terbesar,
        item,
      ) =>
        item.total >
        terbesar.total
          ? item
          : terbesar,
      distribusiData[0] ?? {
        id: 0,
        label: "-",
        motor: 0,
        mobil: 0,
        busBoxTruk: 0,
        total: 0,
      },
    );


  /* =====================================================
     PAGINATION
  ===================================================== */

  const totalPages =
    Math.max(
      1,
      Math.ceil(
        activeData.length /
          pageSize,
      ),
    );


  const paginatedData =
    useMemo(() => {
      const start =
        (currentPage - 1) *
        pageSize;


      return activeData.slice(
        start,
        start +
          pageSize,
      );
    }, [
      activeData,
      currentPage,
      pageSize,
    ]);


  useEffect(() => {
    setCurrentPage(1);
  }, [
    search,
    pageSize,
    activeTab,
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
     FILTER ACTION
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


  /* =====================================================
     PRINT
  ===================================================== */

  const handlePrint = () => {
    window.print();
  };


  /* =====================================================
     EXPORT
  ===================================================== */

  const handleExport = () => {
    let headers: string[] =
      [];

    let rows:
      (
        | string
        | number
      )[][] = [];


    if (
      activeTab ===
      "distribusi"
    ) {
      headers = [
        "No",
        "Lama Parkir",
        "Motor",
        "Mobil",
        "Bus/Box/Truk",
        "Total",
      ];


      rows =
        distribusiData.map(
          (
            item,
            index,
          ) => [
            index + 1,
            item.label,
            item.motor,
            item.mobil,
            item.busBoxTruk,
            item.total,
          ],
        );
    } else {
      headers = [
        "No",
        "Jenis Kendaraan",
        "Total Kendaraan",
        "Total Lama Parkir",
        "Rata-rata Lama Parkir",
      ];


      rows =
        rataRataData.map(
          (
            item,
            index,
          ) => [
            index + 1,

            item.jenisKendaraan,

            item.totalKendaraan,

            formatDurasi(
              item.totalDurasiMenit,
            ),

            formatDurasi(
              item.rataRataMenit,
            ),
          ],
        );
    }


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
      activeTab ===
      "distribusi"
        ? `lama-parkir-${appliedTanggalAwal}-${appliedTanggalAkhir}.csv`
        : `rata-rata-lama-parkir-${appliedTanggalAwal}-${appliedTanggalAkhir}.csv`;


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
          Laporan › Analisis Lama Parkir
        </p>


        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Analisis Lama Parkir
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
              hover:bg-[#F9FAFB]
            "
          >
            <Printer
              size={16}
            />

            Cetak Data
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
              py-2.5
              text-sm
              text-[#344054]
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
            SUMMARY
        ================================================= */}

        <div className="mt-5 grid grid-cols-3 gap-4">

          <div className="rounded-2xl border border-[#EAECF0] bg-white p-5">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF8FF] text-[#0EA5E9]">
              <BarChart3
                size={19}
              />
            </div>


            <p className="mt-4 text-xs font-medium text-[#667085]">
              TOTAL KENDARAAN
            </p>


            <p className="mt-1 text-2xl font-bold text-[#101828]">
              {totalKendaraan.toLocaleString(
                "id-ID",
              )}
            </p>


            <p className="mt-1 text-xs text-[#98A2B3]">
              Kendaraan selesai parkir
            </p>

          </div>



          <div className="rounded-2xl border border-[#EAECF0] bg-white p-5">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF3] text-[#12B76A]">
              <Clock3
                size={19}
              />
            </div>


            <p className="mt-4 text-xs font-medium text-[#667085]">
              RATA-RATA LAMA PARKIR
            </p>


            <p className="mt-1 text-2xl font-bold text-[#027A48]">
              {formatDurasi(
                rataRataKeseluruhan,
              )}
            </p>


            <p className="mt-1 text-xs text-[#98A2B3]">
              Rata-rata seluruh kendaraan
            </p>

          </div>



          <div className="rounded-2xl border border-[#EAECF0] bg-white p-5">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFAEB] text-[#F79009]">
              <Clock3
                size={19}
              />
            </div>


            <p className="mt-4 text-xs font-medium text-[#667085]">
              DURASI TERBANYAK
            </p>


            <p className="mt-1 text-xl font-bold text-[#B54708]">
              {
                bucketTerbanyak.label
              }
            </p>


            <p className="mt-1 text-xs text-[#98A2B3]">
              {
                bucketTerbanyak.total
              }{" "}
              kendaraan
            </p>

          </div>

        </div>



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
                "distribusi",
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
                "distribusi"
                  ? "bg-[#0EA5E9] text-white shadow-sm"
                  : "text-[#667085] hover:bg-[#F9FAFB]"
              }
            `}
          >
            Distribusi Lama Parkir
          </button>


          <button
            type="button"
            onClick={() =>
              setActiveTab(
                "rata-rata",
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
                "rata-rata"
                  ? "bg-[#0EA5E9] text-white shadow-sm"
                  : "text-[#667085] hover:bg-[#F9FAFB]"
              }
            `}
          >
            Rata-Rata Lama Parkir
          </button>

        </div>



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

                {activeTab ===
                "distribusi"
                  ? "Distribusi Lama Parkir"
                  : "Rata-Rata Lama Parkir"}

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

              <div className="relative w-56">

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
                  placeholder={
                    activeTab ===
                    "distribusi"
                      ? "Cari durasi..."
                      : "Cari kendaraan..."
                  }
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


              <span className="text-sm text-[#98A2B3]">
                {
                  activeData.length
                }{" "}
                data
              </span>

            </div>

          </div>



          {/* =================================================
              DISTRIBUSI TABLE
          ================================================= */}

          {activeTab ===
            "distribusi" && (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[900px]">

                <thead className="bg-[#F9FAFB]">

                  <tr>

                    <th className="w-14 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                      No
                    </th>


                    <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                      Lama Parkir
                    </th>


                    <th className="px-4 py-4 text-center text-xs font-medium text-[#667085]">
                      Motor
                    </th>


                    <th className="px-4 py-4 text-center text-xs font-medium text-[#667085]">
                      Mobil
                    </th>


                    <th className="px-4 py-4 text-center text-xs font-medium text-[#667085]">
                      Bus / Box / Truk
                    </th>


                    <th className="px-4 py-4 text-center text-xs font-semibold text-[#344054]">
                      Total
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {(
                    paginatedData as DistribusiRow[]
                  ).map(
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
                          {startNumber +
                            index +
                            1}
                        </td>


                        <td className="px-4 py-4 text-sm font-medium text-[#344054]">
                          {
                            item.label
                          }
                        </td>


                        <td className="px-4 py-4 text-center text-sm text-[#344054]">
                          {
                            item.motor
                          }
                        </td>


                        <td className="px-4 py-4 text-center text-sm text-[#344054]">
                          {
                            item.mobil
                          }
                        </td>


                        <td className="px-4 py-4 text-center text-sm text-[#344054]">
                          {
                            item.busBoxTruk
                          }
                        </td>


                        <td className="px-4 py-4 text-center text-sm font-bold text-[#0EA5E9]">
                          {
                            item.total
                          }
                        </td>

                      </tr>

                    ),
                  )}

                </tbody>


                <tfoot className="bg-[#F9FAFB]">

                  <tr>

                    <td
                      colSpan={2}
                      className="px-4 py-4 text-sm font-bold text-[#101828]"
                    >
                      TOTAL
                    </td>


                    <td className="px-4 py-4 text-center text-sm font-bold">
                      {distribusiData.reduce(
                        (
                          total,
                          item,
                        ) =>
                          total +
                          item.motor,
                        0,
                      )}
                    </td>


                    <td className="px-4 py-4 text-center text-sm font-bold">
                      {distribusiData.reduce(
                        (
                          total,
                          item,
                        ) =>
                          total +
                          item.mobil,
                        0,
                      )}
                    </td>


                    <td className="px-4 py-4 text-center text-sm font-bold">
                      {distribusiData.reduce(
                        (
                          total,
                          item,
                        ) =>
                          total +
                          item.busBoxTruk,
                        0,
                      )}
                    </td>


                    <td className="px-4 py-4 text-center text-base font-bold text-[#0EA5E9]">
                      {
                        totalKendaraan
                      }
                    </td>

                  </tr>

                </tfoot>

              </table>

            </div>

          )}



          {/* =================================================
              RATA-RATA TABLE
          ================================================= */}

          {activeTab ===
            "rata-rata" && (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[850px]">

                <thead className="bg-[#F9FAFB]">

                  <tr>

                    <th className="w-14 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                      No
                    </th>


                    <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                      Jenis Kendaraan
                    </th>


                    <th className="px-4 py-4 text-center text-xs font-medium text-[#667085]">
                      Total Kendaraan
                    </th>


                    <th className="px-4 py-4 text-center text-xs font-medium text-[#667085]">
                      Total Lama Parkir
                    </th>


                    <th className="px-4 py-4 text-center text-xs font-semibold text-[#344054]">
                      Rata-Rata
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {(
                    paginatedData as RataRataRow[]
                  ).map(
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
                          {startNumber +
                            index +
                            1}
                        </td>


                        <td className="px-4 py-4 text-sm font-medium text-[#344054]">
                          {
                            item.jenisKendaraan
                          }
                        </td>


                        <td className="px-4 py-4 text-center text-sm text-[#344054]">
                          {
                            item.totalKendaraan
                          }
                        </td>


                        <td className="px-4 py-4 text-center text-sm text-[#344054]">
                          {formatDurasi(
                            item.totalDurasiMenit,
                          )}
                        </td>


                        <td className="px-4 py-4 text-center text-sm font-bold text-[#0EA5E9]">
                          {formatDurasi(
                            item.rataRataMenit,
                          )}
                        </td>

                      </tr>

                    ),
                  )}

                </tbody>


                <tfoot className="bg-[#F9FAFB]">

                  <tr>

                    <td
                      colSpan={2}
                      className="px-4 py-4 text-sm font-bold text-[#101828]"
                    >
                      TOTAL / RATA-RATA
                    </td>


                    <td className="px-4 py-4 text-center text-sm font-bold">
                      {
                        totalKendaraan
                      }
                    </td>


                    <td className="px-4 py-4 text-center text-sm font-bold">
                      {formatDurasi(
                        totalDurasiKeseluruhan,
                      )}
                    </td>


                    <td className="px-4 py-4 text-center text-base font-bold text-[#0EA5E9]">
                      {formatDurasi(
                        rataRataKeseluruhan,
                      )}
                    </td>

                  </tr>

                </tfoot>

              </table>

            </div>

          )}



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


            <div className="flex gap-2">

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
                  text-[#98A2B3]
                  disabled:opacity-40
                "
              >
                <ChevronLeft
                  size={16}
                />
              </button>


              <div className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-[#0EA5E9] px-3 text-sm font-medium text-white">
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

    </div>
  );
}