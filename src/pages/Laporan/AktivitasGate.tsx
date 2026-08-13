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

type ActiveTab =
  | "pintu"
  | "open-gate";


type TenantData = {
  id: number;
  nama: string;
};


type LokasiData = {
  id: number;
  tenantId: number;
  nama: string;
};


type GateTrafficData = {
  id: number;

  tanggal: string;

  tenantId: number;
  lokasiId: number;

  pintuParkir: string;

  motor: number;
  mobil: number;
  valet: number;
  free: number;

  tamuInapMotor: number;
  tamuInapMobil: number;

  freeMotor: number;
  freeMobil: number;

  flatMotor: number;
  flatMobil: number;
};


type OpenGateData = {
  id: number;

  tanggal: string;

  tenantId: number;
  lokasiId: number;

  namaPetugas: string;

  pintu: string;
  alasan: string;
};


/* =====================================================
   MASTER TENANT
===================================================== */

const tenantData: TenantData[] = [
  {
    id: 1,
    nama: "Putra Perwira Sejati",
  },
  {
    id: 2,
    nama: "Client Sudirman",
  },
  {
    id: 3,
    nama: "Client Kemang",
  },
];


/* =====================================================
   MASTER LOKASI
===================================================== */

const lokasiData: LokasiData[] = [
  {
    id: 1,
    tenantId: 1,
    nama: "PPS — Jakarta",
  },
  {
    id: 2,
    tenantId: 1,
    nama: "PPS Jakarta Area 2",
  },
  {
    id: 3,
    tenantId: 2,
    nama: "PPS Sudirman",
  },
  {
    id: 4,
    tenantId: 3,
    nama: "PPS Kemang",
  },
];


/* =====================================================
   KOLOM KENDARAAN
===================================================== */

const vehicleColumns = [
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


type VehicleKey =
  (typeof vehicleColumns)[number]["key"];


/* =====================================================
   DUMMY DATA PINTU PARKIR
===================================================== */

const gateTrafficData: GateTrafficData[] = [
  {
    id: 1,

    tanggal: "2025-06-09",

    tenantId: 1,
    lokasiId: 1,

    pintuParkir:
      "Gate A — Masuk",

    motor: 80,
    mobil: 45,
    valet: 12,
    free: 5,

    tamuInapMotor: 4,
    tamuInapMobil: 2,

    freeMotor: 3,
    freeMobil: 2,

    flatMotor: 6,
    flatMobil: 4,
  },

  {
    id: 2,

    tanggal: "2025-06-09",

    tenantId: 1,
    lokasiId: 1,

    pintuParkir:
      "Gate B — Keluar",

    motor: 75,
    mobil: 42,
    valet: 10,
    free: 4,

    tamuInapMotor: 3,
    tamuInapMobil: 2,

    freeMotor: 2,
    freeMobil: 1,

    flatMotor: 5,
    flatMobil: 3,
  },

  {
    id: 3,

    tanggal: "2025-06-08",

    tenantId: 1,
    lokasiId: 2,

    pintuParkir:
      "Gate C — Masuk",

    motor: 65,
    mobil: 38,
    valet: 8,
    free: 3,

    tamuInapMotor: 2,
    tamuInapMobil: 1,

    freeMotor: 2,
    freeMobil: 1,

    flatMotor: 4,
    flatMobil: 2,
  },

  {
    id: 4,

    tanggal: "2025-06-08",

    tenantId: 2,
    lokasiId: 3,

    pintuParkir:
      "Gate A — Masuk",

    motor: 55,
    mobil: 36,
    valet: 5,
    free: 2,

    tamuInapMotor: 1,
    tamuInapMobil: 1,

    freeMotor: 1,
    freeMobil: 1,

    flatMotor: 3,
    flatMobil: 2,
  },
];


/* =====================================================
   DUMMY DATA OPEN GATE
===================================================== */

const openGateData: OpenGateData[] = [
  {
    id: 1,

    tanggal:
      "2025-06-09T09:15:33",

    tenantId: 1,
    lokasiId: 1,

    namaPetugas:
      "Budi Santoso",

    pintu: "Gate A",

    alasan:
      "Tiket Hilang",
  },

  {
    id: 2,

    tanggal:
      "2025-06-09T11:02:18",

    tenantId: 1,
    lokasiId: 1,

    namaPetugas:
      "Sari Dewi",

    pintu: "Gate B",

    alasan:
      "Sistem Error",
  },

  {
    id: 3,

    tanggal:
      "2025-06-08T14:35:20",

    tenantId: 1,
    lokasiId: 2,

    namaPetugas:
      "Budi Santoso",

    pintu: "Gate C",

    alasan:
      "Tiket Rusak",
  },

  {
    id: 4,

    tanggal:
      "2025-06-08T17:14:11",

    tenantId: 2,
    lokasiId: 3,

    namaPetugas:
      "Andi Pratama",

    pintu: "Gate A",

    alasan:
      "Sistem Error",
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

  const hours =
    String(
      date.getHours(),
    ).padStart(2, "0");

  const minutes =
    String(
      date.getMinutes(),
    ).padStart(2, "0");

  const seconds =
    String(
      date.getSeconds(),
    ).padStart(2, "0");


  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};


const getDateOnly = (
  value: string,
): string => {
  return value.substring(
    0,
    10,
  );
};


const getGateTotal = (
  item: GateTrafficData,
): number => {
  return vehicleColumns.reduce(
    (
      total,
      column,
    ) =>
      total +
      item[column.key],
    0,
  );
};


/* =====================================================
   COMPONENT
===================================================== */

export default function AktivitasGate() {
  /* =====================================================
     TAB
  ===================================================== */

  const [
    activeTab,
    setActiveTab,
  ] =
    useState<ActiveTab>(
      "pintu",
    );


  /* =====================================================
     FILTER
  ===================================================== */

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
    tenant,
    setTenant,
  ] = useState(
    "semua",
  );


  const [
    lokasi,
    setLokasi,
  ] = useState(
    "semua",
  );


  const [
    petugas,
    setPetugas,
  ] = useState(
    "semua",
  );


  /* =====================================================
     APPLIED FILTER
  ===================================================== */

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
    appliedTenant,
    setAppliedTenant,
  ] = useState(
    "semua",
  );


  const [
    appliedLokasi,
    setAppliedLokasi,
  ] = useState(
    "semua",
  );


  const [
    appliedPetugas,
    setAppliedPetugas,
  ] = useState(
    "semua",
  );


  /* =====================================================
     SEARCH + PAGINATION
  ===================================================== */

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
     LOKASI OPTION BERDASARKAN TENANT
  ===================================================== */

  const lokasiOptions =
    useMemo(() => {
      if (
        tenant ===
        "semua"
      ) {
        return lokasiData;
      }


      return lokasiData.filter(
        (item) =>
          item.tenantId ===
          Number(tenant),
      );
    }, [
      tenant,
    ]);


  /*
   * Kalau tenant berubah dan lokasi yang dipilih
   * bukan milik tenant tersebut, reset lokasi.
   */
  useEffect(() => {
    if (
      lokasi ===
      "semua"
    ) {
      return;
    }


    const exists =
      lokasiOptions.some(
        (item) =>
          item.id ===
          Number(lokasi),
      );


    if (!exists) {
      setLokasi(
        "semua",
      );
    }
  }, [
    lokasi,
    lokasiOptions,
  ]);


  /* =====================================================
     PETUGAS OPTIONS
  ===================================================== */

  const petugasOptions =
    useMemo(() => {
      return Array.from(
        new Set(
          openGateData.map(
            (item) =>
              item.namaPetugas,
          ),
        ),
      );
    }, []);


  /* =====================================================
     FILTER REKAP PINTU
  ===================================================== */

  const filteredGateTraffic =
    useMemo(() => {
      const keyword =
        search
          .trim()
          .toLowerCase();


      return gateTrafficData.filter(
        (item) => {
          const cocokTanggal =
            item.tanggal >=
              appliedTanggalAwal &&
            item.tanggal <=
              appliedTanggalAkhir;


          const cocokTenant =
            appliedTenant ===
              "semua" ||
            item.tenantId ===
              Number(
                appliedTenant,
              );


          const cocokLokasi =
            appliedLokasi ===
              "semua" ||
            item.lokasiId ===
              Number(
                appliedLokasi,
              );


          const tenantName =
            tenantData.find(
              (tenantItem) =>
                tenantItem.id ===
                item.tenantId,
            )?.nama ?? "";


          const lokasiName =
            lokasiData.find(
              (lokasiItem) =>
                lokasiItem.id ===
                item.lokasiId,
            )?.nama ?? "";


          const cocokSearch =
            !keyword ||
            item.pintuParkir
              .toLowerCase()
              .includes(
                keyword,
              ) ||
            tenantName
              .toLowerCase()
              .includes(
                keyword,
              ) ||
            lokasiName
              .toLowerCase()
              .includes(
                keyword,
              );


          return (
            cocokTanggal &&
            cocokTenant &&
            cocokLokasi &&
            cocokSearch
          );
        },
      );
    }, [
      search,
      appliedTanggalAwal,
      appliedTanggalAkhir,
      appliedTenant,
      appliedLokasi,
    ]);


  /* =====================================================
     FILTER OPEN GATE
  ===================================================== */

  const filteredOpenGate =
    useMemo(() => {
      const keyword =
        search
          .trim()
          .toLowerCase();


      return openGateData.filter(
        (item) => {
          const tanggal =
            getDateOnly(
              item.tanggal,
            );


          const cocokTanggal =
            tanggal >=
              appliedTanggalAwal &&
            tanggal <=
              appliedTanggalAkhir;


          const cocokTenant =
            appliedTenant ===
              "semua" ||
            item.tenantId ===
              Number(
                appliedTenant,
              );


          const cocokLokasi =
            appliedLokasi ===
              "semua" ||
            item.lokasiId ===
              Number(
                appliedLokasi,
              );


          const cocokPetugas =
            appliedPetugas ===
              "semua" ||
            item.namaPetugas ===
              appliedPetugas;


          const cocokSearch =
            !keyword ||
            item.namaPetugas
              .toLowerCase()
              .includes(
                keyword,
              ) ||
            item.pintu
              .toLowerCase()
              .includes(
                keyword,
              ) ||
            item.alasan
              .toLowerCase()
              .includes(
                keyword,
              );


          return (
            cocokTanggal &&
            cocokTenant &&
            cocokLokasi &&
            cocokPetugas &&
            cocokSearch
          );
        },
      );
    }, [
      search,
      appliedTanggalAwal,
      appliedTanggalAkhir,
      appliedTenant,
      appliedLokasi,
      appliedPetugas,
    ]);


  /* =====================================================
     ACTIVE COUNT
  ===================================================== */

  const activeDataCount =
    activeTab ===
    "pintu"
      ? filteredGateTraffic.length
      : filteredOpenGate.length;


  /* =====================================================
     PAGINATION
  ===================================================== */

  const totalPages =
    Math.max(
      1,
      Math.ceil(
        activeDataCount /
          pageSize,
      ),
    );


  const paginatedGateTraffic =
    useMemo(() => {
      const start =
        (currentPage - 1) *
        pageSize;


      return filteredGateTraffic.slice(
        start,
        start +
          pageSize,
      );
    }, [
      filteredGateTraffic,
      currentPage,
      pageSize,
    ]);


  const paginatedOpenGate =
    useMemo(() => {
      const start =
        (currentPage - 1) *
        pageSize;


      return filteredOpenGate.slice(
        start,
        start +
          pageSize,
      );
    }, [
      filteredOpenGate,
      currentPage,
      pageSize,
    ]);


  useEffect(() => {
    setCurrentPage(1);
  }, [
    activeTab,
    search,
    pageSize,
    appliedTanggalAwal,
    appliedTanggalAkhir,
    appliedTenant,
    appliedLokasi,
    appliedPetugas,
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
     TOTAL GATE
  ===================================================== */

  const getVehicleTotal = (
    key: VehicleKey,
  ): number => {
    return filteredGateTraffic.reduce(
      (
        total,
        item,
      ) =>
        total +
        item[key],
      0,
    );
  };


  const grandTotalGate =
    filteredGateTraffic.reduce(
      (
        total,
        item,
      ) =>
        total +
        getGateTotal(
          item,
        ),
      0,
    );


  /* =====================================================
     DISPLAY FILTER LABEL
  ===================================================== */

  const appliedTenantName =
    appliedTenant ===
    "semua"
      ? "Semua Tenant"
      : tenantData.find(
          (item) =>
            item.id ===
            Number(
              appliedTenant,
            ),
        )?.nama ??
        "-";


  const appliedLokasiName =
    appliedLokasi ===
    "semua"
      ? "Semua Lokasi"
      : lokasiData.find(
          (item) =>
            item.id ===
            Number(
              appliedLokasi,
            ),
        )?.nama ??
        "-";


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

    setAppliedTenant(
      tenant,
    );

    setAppliedLokasi(
      lokasi,
    );

    setAppliedPetugas(
      petugas,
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
      "pintu"
    ) {
      headers = [
        "No",
        "Tenant",
        "Lokasi",
        "Pintu Parkir",

        ...vehicleColumns.map(
          (column) =>
            column.label,
        ),

        "Total",
      ];


      rows =
        filteredGateTraffic.map(
          (
            item,
            index,
          ) => {
            const tenantName =
              tenantData.find(
                (tenantItem) =>
                  tenantItem.id ===
                  item.tenantId,
              )?.nama ??
              "-";


            const lokasiName =
              lokasiData.find(
                (lokasiItem) =>
                  lokasiItem.id ===
                  item.lokasiId,
              )?.nama ??
              "-";


            return [
              index + 1,

              tenantName,

              lokasiName,

              item.pintuParkir,

              ...vehicleColumns.map(
                (column) =>
                  item[
                    column.key
                  ],
              ),

              getGateTotal(
                item,
              ),
            ];
          },
        );
    } else {
      headers = [
        "No",
        "Nama Petugas",
        "Tenant",
        "Lokasi",
        "Tanggal",
        "Pintu",
        "Alasan",
      ];


      rows =
        filteredOpenGate.map(
          (
            item,
            index,
          ) => {
            const tenantName =
              tenantData.find(
                (tenantItem) =>
                  tenantItem.id ===
                  item.tenantId,
              )?.nama ??
              "-";


            const lokasiName =
              lokasiData.find(
                (lokasiItem) =>
                  lokasiItem.id ===
                  item.lokasiId,
              )?.nama ??
              "-";


            return [
              index + 1,

              item.namaPetugas,

              tenantName,

              lokasiName,

              formatDateTime(
                item.tanggal,
              ),

              item.pintu,

              item.alasan,
            ];
          },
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
      "pintu"
        ? `laporan-pintu-parkir-${appliedTanggalAwal}-${appliedTanggalAkhir}.csv`
        : `laporan-open-gate-${appliedTanggalAwal}-${appliedTanggalAkhir}.csv`;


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
          Laporan › Aktivitas Gate
        </p>


        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Aktivitas Gate
        </h1>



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
                "pintu",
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
                "pintu"
                  ? "bg-[#0EA5E9] text-white shadow-sm"
                  : "text-[#667085] hover:bg-[#F9FAFB]"
              }
            `}
          >
            Rekap Pintu Parkir
          </button>


          <button
            type="button"
            onClick={() =>
              setActiveTab(
                "open-gate",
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
                "open-gate"
                  ? "bg-[#0EA5E9] text-white shadow-sm"
                  : "text-[#667085] hover:bg-[#F9FAFB]"
              }
            `}
          >
            Open Gate
          </button>

        </div>



        {/* =================================================
            FILTER
        ================================================= */}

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
              "
            />

          </div>


          {/* TENANT */}

          <div>

            <label className="mb-2 block text-xs font-medium text-[#667085]">
              Tenant / Client
            </label>


            <select
              value={
                tenant
              }
              onChange={(
                event,
              ) =>
                setTenant(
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

              <option value="semua">
                Semua Tenant
              </option>


              {tenantData.map(
                (item) => (

                  <option
                    key={
                      item.id
                    }
                    value={
                      item.id
                    }
                  >
                    {
                      item.nama
                    }
                  </option>

                ),
              )}

            </select>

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

              <option value="semua">
                Semua Lokasi
              </option>


              {lokasiOptions.map(
                (item) => (

                  <option
                    key={
                      item.id
                    }
                    value={
                      item.id
                    }
                  >
                    {
                      item.nama
                    }
                  </option>

                ),
              )}

            </select>

          </div>



          {/* PETUGAS - KHUSUS OPEN GATE */}

          {activeTab ===
            "open-gate" && (

            <div>

              <label className="mb-2 block text-xs font-medium text-[#667085]">
                Nama Petugas
              </label>


              <select
                value={
                  petugas
                }
                onChange={(
                  event,
                ) =>
                  setPetugas(
                    event.target
                      .value,
                  )
                }
                className="
                  min-w-[190px]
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

                <option value="semua">
                  Semua Petugas
                </option>


                {petugasOptions.map(
                  (
                    nama,
                  ) => (

                    <option
                      key={
                        nama
                      }
                      value={
                        nama
                      }
                    >
                      {
                        nama
                      }
                    </option>

                  ),
                )}

              </select>

            </div>

          )}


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

        <section className="mt-5 overflow-hidden rounded-2xl border border-[#EAECF0] bg-white">

          {/* HEADER */}

          <div className="flex items-center justify-between border-b border-[#EAECF0] px-5 py-5">

            <div>

              <h2 className="font-semibold text-[#101828]">
                {activeTab ===
                "pintu"
                  ? "Rekap Pintu Parkir"
                  : "Aktivitas Open Gate"}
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
                {appliedTenantName}
                {" · "}
                {appliedLokasiName}
              </p>

            </div>


            <div className="flex gap-2">

              <button
                onClick={
                  handlePrint
                }
                className="flex items-center gap-2 rounded-lg border border-[#D0D5DD] px-4 py-2 text-sm text-[#344054]"
              >
                <Printer
                  size={16}
                />

                Cetak
              </button>


              <button
                onClick={
                  handleExport
                }
                className="flex items-center gap-2 rounded-lg border border-[#D0D5DD] px-4 py-2 text-sm text-[#344054]"
              >
                <Download
                  size={16}
                />

                Excel
              </button>

            </div>

          </div>



          {/* SEARCH */}

          <div className="flex items-center justify-between gap-4 px-5 py-4">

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
                className="rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm"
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
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#98A2B3]"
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
                  placeholder="Cari data..."
                  className="w-full rounded-lg border border-[#D0D5DD] py-2 pl-9 pr-3 text-sm outline-none focus:border-[#0EA5E9]"
                />

              </div>


              <span className="text-sm text-[#98A2B3]">
                {
                  activeDataCount
                }{" "}
                data
              </span>

            </div>

          </div>



          {/* =================================================
              REKAP PINTU
          ================================================= */}

          {activeTab ===
            "pintu" && (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[1800px]">

                <thead className="bg-[#F9FAFB]">

                  <tr>

                    <th className="w-14 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                      No
                    </th>


                    <th className="min-w-[190px] px-4 py-4 text-left text-xs font-medium text-[#667085]">
                      Pintu Parkir
                    </th>


                    {vehicleColumns.map(
                      (
                        column,
                      ) => (

                        <th
                          key={
                            column.key
                          }
                          className="px-4 py-4 text-center text-xs font-medium text-[#667085]"
                        >
                          {
                            column.label
                          }
                        </th>

                      ),
                    )}


                    <th className="px-4 py-4 text-center text-xs font-bold text-[#344054]">
                      Total
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {paginatedGateTraffic.map(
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
                            item.pintuParkir
                          }
                        </td>


                        {vehicleColumns.map(
                          (
                            column,
                          ) => (

                            <td
                              key={`${item.id}-${column.key}`}
                              className="px-4 py-4 text-center text-sm text-[#344054]"
                            >
                              {
                                item[
                                  column.key
                                ]
                              }
                            </td>

                          ),
                        )}


                        <td className="px-4 py-4 text-center text-sm font-bold text-[#0EA5E9]">
                          {getGateTotal(
                            item,
                          )}
                        </td>

                      </tr>

                    ),
                  )}

                </tbody>


                {filteredGateTraffic.length >
                  0 && (

                  <tfoot className="bg-[#F9FAFB]">

                    <tr>

                      <td
                        colSpan={2}
                        className="px-4 py-4 text-sm font-bold text-[#101828]"
                      >
                        TOTAL
                      </td>


                      {vehicleColumns.map(
                        (
                          column,
                        ) => (

                          <td
                            key={`${column.key}-total`}
                            className="px-4 py-4 text-center text-sm font-bold"
                          >
                            {getVehicleTotal(
                              column.key,
                            )}
                          </td>

                        ),
                      )}


                      <td className="px-4 py-4 text-center text-base font-bold text-[#0EA5E9]">
                        {
                          grandTotalGate
                        }
                      </td>

                    </tr>

                  </tfoot>

                )}

              </table>

            </div>

          )}



          {/* =================================================
              OPEN GATE
          ================================================= */}

          {activeTab ===
            "open-gate" && (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[1050px]">

                <thead className="bg-[#F9FAFB]">

                  <tr>

                    <th className="w-14 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                      No
                    </th>


                    <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                      Nama Petugas
                    </th>


                    <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                      Tanggal
                    </th>


                    <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                      Pintu
                    </th>


                    <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                      Alasan
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {paginatedOpenGate.map(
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
                            item.namaPetugas
                          }
                        </td>


                        <td className="whitespace-nowrap px-4 py-4 text-sm text-[#344054]">
                          {formatDateTime(
                            item.tanggal,
                          )}
                        </td>


                        <td className="px-4 py-4 text-sm text-[#344054]">
                          {
                            item.pintu
                          }
                        </td>


                        <td className="px-4 py-4">

                          <span className="rounded-full bg-[#FFFAEB] px-2.5 py-1 text-xs font-medium text-[#B54708]">
                            {
                              item.alasan
                            }
                          </span>

                        </td>

                      </tr>

                    ),
                  )}

                </tbody>

              </table>

            </div>

          )}



          {/* =================================================
              PAGINATION
          ================================================= */}

          <div className="flex items-center justify-between border-t border-[#EAECF0] px-5 py-4">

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
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#EAECF0] text-[#98A2B3] disabled:opacity-40"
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
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#EAECF0] text-[#98A2B3] disabled:opacity-40"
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