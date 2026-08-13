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


type TicketDetail = {
  casual: number;
  passGp: number;
};

type TicketGroup = {
  system: TicketDetail;
  manualSystem: TicketDetail;
  manualMurni: TicketDetail;
};

type ParkirPeriodeData = {
  id: number;
  jenisKendaraan:
    | "MOBIL"
    | "MOBIL_INAP"
    | "MOTOR"
    | "MOTOR_INAP"
    | "VALET";

  pemakaian: TicketGroup;
  diterima: TicketGroup;
};


const initialData: ParkirPeriodeData[] = [
  {
    id: 1,
    jenisKendaraan: "MOBIL",

    pemakaian: {
      system: {
        casual: 50,
        passGp: 5,
      },

      manualSystem: {
        casual: 10,
        passGp: 2,
      },

      manualMurni: {
        casual: 5,
        passGp: 1,
      },
    },

    diterima: {
      system: {
        casual: 45,
        passGp: 5,
      },

      manualSystem: {
        casual: 9,
        passGp: 2,
      },

      manualMurni: {
        casual: 4,
        passGp: 1,
      },
    },
  },

  {
    id: 2,
    jenisKendaraan: "MOBIL_INAP",

    pemakaian: {
      system: {
        casual: 8,
        passGp: 1,
      },

      manualSystem: {
        casual: 2,
        passGp: 0,
      },

      manualMurni: {
        casual: 1,
        passGp: 0,
      },
    },

    diterima: {
      system: {
        casual: 7,
        passGp: 1,
      },

      manualSystem: {
        casual: 2,
        passGp: 0,
      },

      manualMurni: {
        casual: 1,
        passGp: 0,
      },
    },
  },

  {
    id: 3,
    jenisKendaraan: "MOTOR",

    pemakaian: {
      system: {
        casual: 80,
        passGp: 10,
      },

      manualSystem: {
        casual: 20,
        passGp: 3,
      },

      manualMurni: {
        casual: 8,
        passGp: 2,
      },
    },

    diterima: {
      system: {
        casual: 75,
        passGp: 9,
      },

      manualSystem: {
        casual: 18,
        passGp: 3,
      },

      manualMurni: {
        casual: 7,
        passGp: 2,
      },
    },
  },

  {
    id: 4,
    jenisKendaraan: "MOTOR_INAP",

    pemakaian: {
      system: {
        casual: 6,
        passGp: 1,
      },

      manualSystem: {
        casual: 2,
        passGp: 0,
      },

      manualMurni: {
        casual: 1,
        passGp: 0,
      },
    },

    diterima: {
      system: {
        casual: 5,
        passGp: 1,
      },

      manualSystem: {
        casual: 2,
        passGp: 0,
      },

      manualMurni: {
        casual: 1,
        passGp: 0,
      },
    },
  },

  {
    id: 5,
    jenisKendaraan: "VALET",

    pemakaian: {
      system: {
        casual: 12,
        passGp: 0,
      },

      manualSystem: {
        casual: 0,
        passGp: 0,
      },

      manualMurni: {
        casual: 0,
        passGp: 0,
      },
    },

    diterima: {
      system: {
        casual: 11,
        passGp: 0,
      },

      manualSystem: {
        casual: 0,
        passGp: 0,
      },

      manualMurni: {
        casual: 0,
        passGp: 0,
      },
    },
  },
];


const getTotalGroup = (
  group: TicketGroup,
) => {
  const casual =
    group.system.casual +
    group.manualSystem.casual +
    group.manualMurni.casual;

  const passGp =
    group.system.passGp +
    group.manualSystem.passGp +
    group.manualMurni.passGp;

  return {
    casual,
    passGp,
    total: casual + passGp,
  };
};


export default function ParkirByPeriode() {
  const [data] =
    useState<ParkirPeriodeData[]>(
      initialData,
    );


  const [tanggalAwal, setTanggalAwal] =
    useState("2025-06-01");

  const [tanggalAkhir, setTanggalAkhir] =
    useState("2025-06-09");

  const [lokasi, setLokasi] =
    useState("Semua Lokasi");


  const [
    appliedTanggalAwal,
    setAppliedTanggalAwal,
  ] = useState("2025-06-01");

  const [
    appliedTanggalAkhir,
    setAppliedTanggalAkhir,
  ] = useState("2025-06-09");

  const [
    appliedLokasi,
    setAppliedLokasi,
  ] = useState("Semua Lokasi");


  const [search, setSearch] =
    useState("");

  const [pageSize, setPageSize] =
    useState(10);

  const [currentPage, setCurrentPage] =
    useState(1);


  const filteredData = useMemo(() => {
    const keyword = search
      .trim()
      .toLowerCase();

    return data.filter((item) => {
      if (!keyword) {
        return true;
      }

      return item.jenisKendaraan
        .toLowerCase()
        .includes(keyword);
    });
  }, [
    data,
    search,
  ]);


  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredData.length /
        pageSize,
    ),
  );


  const paginatedData = useMemo(() => {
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


  const handleFilter = () => {
    if (
      tanggalAwal >
      tanggalAkhir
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

    setAppliedLokasi(
      lokasi,
    );
  };


  const handlePrint = () => {
    window.print();
  };


  const handleExport = () => {
    const headers = [
      "No",
      "Jenis Kendaraan",

      "Pemakaian System Casual",
      "Pemakaian System Pass/GP",

      "Pemakaian Manual System Casual",
      "Pemakaian Manual System Pass/GP",

      "Pemakaian Manual Murni Casual",
      "Pemakaian Manual Murni Pass/GP",

      "Total Casual Masuk",
      "Total Pass Masuk",

      "Diterima System Casual",
      "Diterima System Pass/GP",

      "Diterima Manual System Casual",
      "Diterima Manual System Pass/GP",

      "Diterima Manual Murni Casual",
      "Diterima Manual Murni Pass/GP",

      "Total Casual Keluar",
      "Total Pass Keluar",

      "Selisih Casual",
      "Selisih Pass/GP",
    ];


    const rows =
      filteredData.map(
        (item, index) => {
          const masuk =
            getTotalGroup(
              item.pemakaian,
            );

          const keluar =
            getTotalGroup(
              item.diterima,
            );

          return [
            index + 1,
            item.jenisKendaraan,

            item.pemakaian.system
              .casual,
            item.pemakaian.system
              .passGp,

            item.pemakaian
              .manualSystem.casual,
            item.pemakaian
              .manualSystem.passGp,

            item.pemakaian
              .manualMurni.casual,
            item.pemakaian
              .manualMurni.passGp,

            masuk.casual,
            masuk.passGp,

            item.diterima.system
              .casual,
            item.diterima.system
              .passGp,

            item.diterima
              .manualSystem.casual,
            item.diterima
              .manualSystem.passGp,

            item.diterima
              .manualMurni.casual,
            item.diterima
              .manualMurni.passGp,

            keluar.casual,
            keluar.passGp,

            masuk.casual -
              keluar.casual,

            masuk.passGp -
              keluar.passGp,
          ];
        },
      );


    const csv = [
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


    const blob = new Blob(
      [`\uFEFF${csv}`],
      {
        type: "text/csv;charset=utf-8;",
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
      "laporan-parkir-periode.csv";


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


  const totalMasuk =
    filteredData.reduce(
      (total, item) =>
        total +
        getTotalGroup(
          item.pemakaian,
        ).total,
      0,
    );


  const totalKeluar =
    filteredData.reduce(
      (total, item) =>
        total +
        getTotalGroup(
          item.diterima,
        ).total,
      0,
    );


  const totalSelisih =
    totalMasuk -
    totalKeluar;


  const startNumber =
    (currentPage - 1) *
    pageSize;


  return (
    <div className="min-h-screen bg-[#F7F8FA]">

      <Sidebar />

      <Navbar />


      <main className="ml-64 p-8">

        {/* HEADER */}

        <p className="text-sm text-[#98A2B3]">
          Laporan › Parkir By Periode
        </p>


        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Laporan Parkir By Periode
        </h1>



        {/* FILTER */}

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
              Mulai Tanggal
            </label>


            <input
              type="date"
              value={
                tanggalAwal
              }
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
              Sampai Tanggal
            </label>


            <input
              type="date"
              value={
                tanggalAkhir
              }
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
                min-w-[190px]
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
            <Printer size={16} />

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
            <Download size={16} />

            Export Excel
          </button>

        </section>



        {/* SUMMARY */}

        <div className="mt-5 grid grid-cols-3 gap-4">

          <div className="rounded-xl border border-[#EAECF0] bg-white p-4">

            <p className="text-xs text-[#667085]">
              Total Tiket Masuk
            </p>

            <p className="mt-1 text-xl font-bold text-[#0EA5E9]">
              {totalMasuk}
            </p>

          </div>


          <div className="rounded-xl border border-[#EAECF0] bg-white p-4">

            <p className="text-xs text-[#667085]">
              Total Tiket Keluar
            </p>

            <p className="mt-1 text-xl font-bold text-[#10B981]">
              {totalKeluar}
            </p>

          </div>


          <div className="rounded-xl border border-[#EAECF0] bg-white p-4">

            <p className="text-xs text-[#667085]">
              Selisih Tiket
            </p>

            <p className="mt-1 text-xl font-bold text-[#F59E0B]">
              {totalSelisih}
            </p>

          </div>

        </div>



        {/* TABLE CARD */}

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

          {/* CARD HEADER */}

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
                Laporan Parkir Periode
              </h2>

              <p className="mt-1 text-xs text-[#98A2B3]">
                {appliedTanggalAwal}
                {" – "}
                {appliedTanggalAkhir}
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
                "
              >
                <Printer size={16} />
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
                "
              >
                <Download size={16} />
                Excel
              </button>

            </div>

          </div>



          {/* SEARCH */}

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


              <span className="text-sm text-[#98A2B3]">
                {filteredData.length} data
              </span>

            </div>

          </div>



          {/* TABLE */}

          <div className="overflow-x-auto">

            <table className="w-full min-w-[2550px]">

              <thead>

                {/* HEADER LEVEL 1 */}

                <tr className="bg-[#F9FAFB]">

                  <th
                    rowSpan={3}
                    className="px-4 py-4 text-left text-xs font-medium text-[#667085]"
                  >
                    No
                  </th>


                  <th
                    rowSpan={3}
                    className="min-w-[140px] px-4 py-4 text-left text-xs font-medium text-[#667085]"
                  >
                    Jenis Kendaraan
                  </th>


                  <th
                    colSpan={6}
                    className="
                      border-l
                      border-[#EAECF0]
                      px-4
                      py-3
                      text-center
                      text-xs
                      font-semibold
                      text-[#026AA2]
                    "
                  >
                    Pemakaian Tiket
                  </th>


                  <th
                    colSpan={2}
                    className="
                      border-l
                      border-[#EAECF0]
                      px-4
                      py-3
                      text-center
                      text-xs
                      font-semibold
                      text-[#026AA2]
                    "
                  >
                    Total Masuk
                  </th>


                  <th
                    colSpan={6}
                    className="
                      border-l
                      border-[#EAECF0]
                      px-4
                      py-3
                      text-center
                      text-xs
                      font-semibold
                      text-[#027A48]
                    "
                  >
                    Tiket Diterima
                  </th>


                  <th
                    colSpan={2}
                    className="
                      border-l
                      border-[#EAECF0]
                      px-4
                      py-3
                      text-center
                      text-xs
                      font-semibold
                      text-[#027A48]
                    "
                  >
                    Total Keluar
                  </th>


                  <th
                    colSpan={2}
                    className="
                      border-l
                      border-[#EAECF0]
                      px-4
                      py-3
                      text-center
                      text-xs
                      font-semibold
                      text-[#B54708]
                    "
                  >
                    Selisih
                  </th>

                </tr>



                {/* HEADER LEVEL 2 */}

                <tr className="bg-[#F9FAFB]">

                  {/* MASUK */}

                  <th
                    colSpan={2}
                    className="border-l border-[#EAECF0] px-3 py-3 text-center text-[11px] font-medium text-[#344054]"
                  >
                    System
                  </th>


                  <th
                    colSpan={2}
                    className="border-l border-[#EAECF0] px-3 py-3 text-center text-[11px] font-medium text-[#344054]"
                  >
                    Manual System
                  </th>


                  <th
                    colSpan={2}
                    className="border-l border-[#EAECF0] px-3 py-3 text-center text-[11px] font-medium text-[#344054]"
                  >
                    Manual Murni
                  </th>


                  <th
                    rowSpan={2}
                    className="border-l border-[#EAECF0] px-3 py-3 text-center text-[11px] text-[#667085]"
                  >
                    Casual
                  </th>


                  <th
                    rowSpan={2}
                    className="px-3 py-3 text-center text-[11px] text-[#667085]"
                  >
                    Pass/GP
                  </th>



                  {/* KELUAR */}

                  <th
                    colSpan={2}
                    className="border-l border-[#EAECF0] px-3 py-3 text-center text-[11px] font-medium text-[#344054]"
                  >
                    System
                  </th>


                  <th
                    colSpan={2}
                    className="border-l border-[#EAECF0] px-3 py-3 text-center text-[11px] font-medium text-[#344054]"
                  >
                    Manual System
                  </th>


                  <th
                    colSpan={2}
                    className="border-l border-[#EAECF0] px-3 py-3 text-center text-[11px] font-medium text-[#344054]"
                  >
                    Manual Murni
                  </th>


                  <th
                    rowSpan={2}
                    className="border-l border-[#EAECF0] px-3 py-3 text-center text-[11px] text-[#667085]"
                  >
                    Casual
                  </th>


                  <th
                    rowSpan={2}
                    className="px-3 py-3 text-center text-[11px] text-[#667085]"
                  >
                    Pass/GP
                  </th>


                  <th
                    rowSpan={2}
                    className="border-l border-[#EAECF0] px-3 py-3 text-center text-[11px] text-[#667085]"
                  >
                    Casual
                  </th>


                  <th
                    rowSpan={2}
                    className="px-3 py-3 text-center text-[11px] text-[#667085]"
                  >
                    Pass/GP
                  </th>

                </tr>



                {/* HEADER LEVEL 3 */}

                <tr className="bg-[#F9FAFB]">

                  {Array.from({
                    length: 6,
                  }).flatMap(
                    (_, index) => [
                      index % 2 === 0
                        ? null
                        : null,
                    ],
                  )}


                  {/* MASUK */}

                  <th className="border-l border-[#EAECF0] px-3 py-3 text-center text-[10px] text-[#667085]">
                    Casual
                  </th>

                  <th className="px-3 py-3 text-center text-[10px] text-[#667085]">
                    Pass/GP
                  </th>

                  <th className="border-l border-[#EAECF0] px-3 py-3 text-center text-[10px] text-[#667085]">
                    Casual
                  </th>

                  <th className="px-3 py-3 text-center text-[10px] text-[#667085]">
                    Pass/GP
                  </th>

                  <th className="border-l border-[#EAECF0] px-3 py-3 text-center text-[10px] text-[#667085]">
                    Casual
                  </th>

                  <th className="px-3 py-3 text-center text-[10px] text-[#667085]">
                    Pass/GP
                  </th>


                  {/* KELUAR */}

                  <th className="border-l border-[#EAECF0] px-3 py-3 text-center text-[10px] text-[#667085]">
                    Casual
                  </th>

                  <th className="px-3 py-3 text-center text-[10px] text-[#667085]">
                    Pass/GP
                  </th>

                  <th className="border-l border-[#EAECF0] px-3 py-3 text-center text-[10px] text-[#667085]">
                    Casual
                  </th>

                  <th className="px-3 py-3 text-center text-[10px] text-[#667085]">
                    Pass/GP
                  </th>

                  <th className="border-l border-[#EAECF0] px-3 py-3 text-center text-[10px] text-[#667085]">
                    Casual
                  </th>

                  <th className="px-3 py-3 text-center text-[10px] text-[#667085]">
                    Pass/GP
                  </th>

                </tr>

              </thead>



              <tbody>

                {paginatedData.map(
                  (item, index) => {

                    const masuk =
                      getTotalGroup(
                        item.pemakaian,
                      );

                    const keluar =
                      getTotalGroup(
                        item.diterima,
                      );


                    return (

                      <tr
                        key={item.id}
                        className="
                          border-b
                          border-[#F2F4F7]
                          hover:bg-[#F9FAFB]
                        "
                      >

                        <td className="px-4 py-4 text-sm text-[#98A2B3]">
                          {startNumber +
                            index +
                            1}
                        </td>


                        <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-[#344054]">
                          {item.jenisKendaraan}
                        </td>


                        {/* PEMAKAIAN */}

                        <td className="border-l px-3 py-4 text-center text-sm">
                          {item.pemakaian.system.casual}
                        </td>

                        <td className="px-3 py-4 text-center text-sm">
                          {item.pemakaian.system.passGp}
                        </td>


                        <td className="border-l px-3 py-4 text-center text-sm">
                          {item.pemakaian.manualSystem.casual}
                        </td>

                        <td className="px-3 py-4 text-center text-sm">
                          {item.pemakaian.manualSystem.passGp}
                        </td>


                        <td className="border-l px-3 py-4 text-center text-sm">
                          {item.pemakaian.manualMurni.casual}
                        </td>

                        <td className="px-3 py-4 text-center text-sm">
                          {item.pemakaian.manualMurni.passGp}
                        </td>


                        <td className="border-l px-3 py-4 text-center text-sm font-semibold text-[#026AA2]">
                          {masuk.casual}
                        </td>

                        <td className="px-3 py-4 text-center text-sm font-semibold text-[#026AA2]">
                          {masuk.passGp}
                        </td>



                        {/* DITERIMA */}

                        <td className="border-l px-3 py-4 text-center text-sm">
                          {item.diterima.system.casual}
                        </td>

                        <td className="px-3 py-4 text-center text-sm">
                          {item.diterima.system.passGp}
                        </td>


                        <td className="border-l px-3 py-4 text-center text-sm">
                          {item.diterima.manualSystem.casual}
                        </td>

                        <td className="px-3 py-4 text-center text-sm">
                          {item.diterima.manualSystem.passGp}
                        </td>


                        <td className="border-l px-3 py-4 text-center text-sm">
                          {item.diterima.manualMurni.casual}
                        </td>

                        <td className="px-3 py-4 text-center text-sm">
                          {item.diterima.manualMurni.passGp}
                        </td>


                        <td className="border-l px-3 py-4 text-center text-sm font-semibold text-[#027A48]">
                          {keluar.casual}
                        </td>

                        <td className="px-3 py-4 text-center text-sm font-semibold text-[#027A48]">
                          {keluar.passGp}
                        </td>



                        {/* SELISIH */}

                        <td
                          className="
                            border-l
                            px-3
                            py-4
                            text-center
                            text-sm
                            font-semibold
                            text-[#B54708]
                          "
                        >
                          {masuk.casual -
                            keluar.casual}
                        </td>


                        <td className="px-3 py-4 text-center text-sm font-semibold text-[#B54708]">
                          {masuk.passGp -
                            keluar.passGp}
                        </td>

                      </tr>

                    );

                  },
                )}

              </tbody>

            </table>

          </div>



          {/* PAGINATION */}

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
                disabled={
                  currentPage === 1
                }
                onClick={() =>
                  setCurrentPage(
                    (prev) =>
                      prev - 1,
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
                disabled={
                  currentPage ===
                  totalPages
                }
                onClick={() =>
                  setCurrentPage(
                    (prev) =>
                      prev + 1,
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
                <ChevronRight size={16} />
              </button>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}