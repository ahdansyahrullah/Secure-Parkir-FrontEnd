import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Building2,
  Car,
  ChevronLeft,
  ChevronRight,
  Download,
  MapPin,
  Phone,
  Printer,
  Search,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";


/* =====================================================
   TYPES
===================================================== */

type TenantData = {
  id: number;
  nama: string;
  alamat: string;
  telepon: string;
  kapasitas: number;
};


type CheckInOutData = {
  id: number;
  tenantId: number;
  tenant: string;
  lokasi: string;
  totalMasuk: number;
  totalKeluar: number;
};


/* =====================================================
   MASTER TENANT
===================================================== */

const tenantData: TenantData[] = [
  {
    id: 1,
    nama: "Putra Perwira Sejati",
    alamat:
      "Jl. Contoh Area Parkir No. 10, Jakarta",
    telepon: "021-5551234",
    kapasitas: 500,
  },
  {
    id: 2,
    nama: "PPS Sudirman",
    alamat:
      "Jl. Jenderal Sudirman, Jakarta",
    telepon: "021-5555678",
    kapasitas: 350,
  },
  {
    id: 3,
    nama: "PPS Kemang",
    alamat:
      "Jl. Kemang Raya, Jakarta Selatan",
    telepon: "021-5559876",
    kapasitas: 250,
  },
];


/* =====================================================
   DUMMY REPORT DATA
===================================================== */

const initialData: CheckInOutData[] = [
  {
    id: 1,
    tenantId: 1,
    tenant: "Putra Perwira Sejati",
    lokasi: "Jakarta",
    totalMasuk: 247,
    totalKeluar: 219,
  },
  {
    id: 2,
    tenantId: 2,
    tenant: "PPS Sudirman",
    lokasi: "Jakarta",
    totalMasuk: 186,
    totalKeluar: 174,
  },
  {
    id: 3,
    tenantId: 3,
    tenant: "PPS Kemang",
    lokasi: "Jakarta Selatan",
    totalMasuk: 132,
    totalKeluar: 127,
  },
];


/* =====================================================
   HELPER
===================================================== */

const formatDate = (
  value: string,
): string => {
  return new Date(
    `${value}T00:00:00`,
  ).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};


/* =====================================================
   COMPONENT
===================================================== */

export default function LaporanCheckInOut() {
  const [
    tanggalAwal,
    setTanggalAwal,
  ] = useState("2025-06-01");

  const [
    tanggalAkhir,
    setTanggalAkhir,
  ] = useState("2025-06-09");

  const [
    selectedTenant,
    setSelectedTenant,
  ] = useState("1");


  const [
    appliedTanggalAwal,
    setAppliedTanggalAwal,
  ] = useState("2025-06-01");

  const [
    appliedTanggalAkhir,
    setAppliedTanggalAkhir,
  ] = useState("2025-06-09");

  const [
    appliedTenant,
    setAppliedTenant,
  ] = useState("1");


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
     SELECTED TENANT PROFILE
  ===================================================== */

  const tenantProfile =
    useMemo(() => {
      if (
        appliedTenant ===
        "semua"
      ) {
        return null;
      }

      return (
        tenantData.find(
          (tenant) =>
            tenant.id ===
            Number(
              appliedTenant,
            ),
        ) ?? null
      );
    }, [
      appliedTenant,
    ]);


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
          const cocokTenant =
            appliedTenant ===
              "semua" ||
            item.tenantId ===
              Number(
                appliedTenant,
              );

          const cocokSearch =
            !keyword ||
            item.tenant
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
            cocokTenant &&
            cocokSearch
          );
        },
      );
    }, [
      appliedTenant,
      search,
    ]);


  /* =====================================================
     TOTAL
  ===================================================== */

  const totalMasuk =
    filteredData.reduce(
      (
        total,
        item,
      ) =>
        total +
        item.totalMasuk,
      0,
    );


  const totalKeluar =
    filteredData.reduce(
      (
        total,
        item,
      ) =>
        total +
        item.totalKeluar,
      0,
    );


  const kendaraanDalam =
    totalMasuk -
    totalKeluar;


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
    appliedTenant,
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
     ACTIONS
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
      selectedTenant,
    );

    setCurrentPage(1);
  };


  const handlePrint = () => {
    window.print();
  };


  const handleExport = () => {
    const headers = [
      "No",
      "Tenant / Lokasi",
      "Total Masuk",
      "Total Keluar",
      "Kendaraan Dalam",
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
          `${item.tenant} - ${item.lokasi}`,
          item.totalMasuk,
          item.totalKeluar,
          item.totalMasuk -
            item.totalKeluar,
        ],
      );


    rows.push([
      "",
      "TOTAL",
      totalMasuk,
      totalKeluar,
      kendaraanDalam,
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
      `laporan-check-in-out-${appliedTanggalAwal}-${appliedTanggalAkhir}.csv`;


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
          Laporan › Check In & Check Out
        </p>


        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Laporan Check In & Check Out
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


          {/* TENANT */}

          <div>

            <label className="mb-2 block text-xs font-medium text-[#667085]">
              Tenant / Client
            </label>


            <select
              value={
                selectedTenant
              }
              onChange={(
                event,
              ) =>
                setSelectedTenant(
                  event.target
                    .value,
                )
              }
              className="
                min-w-[230px]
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

              <option value="semua">
                Semua Tenant
              </option>


              {tenantData.map(
                (tenant) => (

                  <option
                    key={
                      tenant.id
                    }
                    value={
                      tenant.id
                    }
                  >
                    {
                      tenant.nama
                    }
                  </option>

                ),
              )}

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



        {/* =================================================
            TENANT PROFILE
        ================================================= */}

        {tenantProfile && (

          <section
            className="
              mt-5
              rounded-2xl
              border
              border-[#EAECF0]
              bg-white
              p-5
            "
          >

            <div
              className="
                flex
                items-start
                justify-between
                gap-6
              "
            >

              {/* LEFT */}

              <div className="flex gap-4">

                <div
                  className="
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-[#EFF8FF]
                    text-[#0EA5E9]
                  "
                >
                  <Building2
                    size={22}
                  />
                </div>


                <div>

                  <p className="text-xs font-medium uppercase tracking-wide text-[#98A2B3]">
                    Tenant / Client PPS
                  </p>


                  <h2 className="mt-1 text-lg font-bold text-[#101828]">
                    {
                      tenantProfile.nama
                    }
                  </h2>


                  <div
                    className="
                      mt-4
                      flex
                      flex-wrap
                      gap-x-8
                      gap-y-3
                    "
                  >

                    {/* ALAMAT */}

                    <div className="flex items-start gap-2">

                      <MapPin
                        size={16}
                        className="mt-0.5 text-[#98A2B3]"
                      />

                      <div>
                        <p className="text-xs text-[#98A2B3]">
                          Alamat
                        </p>

                        <p className="mt-0.5 text-sm text-[#344054]">
                          {
                            tenantProfile.alamat
                          }
                        </p>
                      </div>

                    </div>


                    {/* TELEPON */}

                    <div className="flex items-start gap-2">

                      <Phone
                        size={16}
                        className="mt-0.5 text-[#98A2B3]"
                      />

                      <div>
                        <p className="text-xs text-[#98A2B3]">
                          No. Telepon
                        </p>

                        <p className="mt-0.5 text-sm text-[#344054]">
                          {
                            tenantProfile.telepon
                          }
                        </p>
                      </div>

                    </div>

                  </div>

                </div>

              </div>



              {/* CAPACITY */}

              <div
                className="
                  min-w-[180px]
                  rounded-xl
                  bg-[#F9FAFB]
                  p-4
                "
              >

                <div className="flex items-center gap-2 text-[#667085]">

                  <Car
                    size={17}
                  />

                  <p className="text-xs font-medium">
                    Kapasitas Parkir
                  </p>

                </div>


                <p className="mt-2 text-2xl font-bold text-[#101828]">
                  {
                    tenantProfile.kapasitas
                  }
                </p>

                <p className="mt-1 text-xs text-[#98A2B3]">
                  Kendaraan
                </p>

              </div>

            </div>

          </section>

        )}



        {/* =================================================
            SUMMARY
        ================================================= */}

        <div className="mt-5 grid grid-cols-3 gap-4">

          {/* MASUK */}

          <div
            className="
              rounded-2xl
              border
              border-[#EAECF0]
              bg-white
              p-5
            "
          >

            <p className="text-xs font-medium text-[#667085]">
              TOTAL MASUK
            </p>

            <p className="mt-2 text-2xl font-bold text-[#0EA5E9]">
              {
                totalMasuk
              }
            </p>

            <p className="mt-1 text-xs text-[#98A2B3]">
              Kendaraan masuk
            </p>

          </div>


          {/* KELUAR */}

          <div
            className="
              rounded-2xl
              border
              border-[#EAECF0]
              bg-white
              p-5
            "
          >

            <p className="text-xs font-medium text-[#667085]">
              TOTAL KELUAR
            </p>

            <p className="mt-2 text-2xl font-bold text-[#12B76A]">
              {
                totalKeluar
              }
            </p>

            <p className="mt-1 text-xs text-[#98A2B3]">
              Kendaraan keluar
            </p>

          </div>


          {/* DALAM */}

          <div
            className="
              rounded-2xl
              border
              border-[#EAECF0]
              bg-white
              p-5
            "
          >

            <p className="text-xs font-medium text-[#667085]">
              KENDARAAN DALAM
            </p>

            <p className="mt-2 text-2xl font-bold text-[#F79009]">
              {
                kendaraanDalam
              }
            </p>

            <p className="mt-1 text-xs text-[#98A2B3]">
              Masih berada di area parkir
            </p>

          </div>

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
                Data Check In & Check Out
              </h2>

              <p className="mt-1 text-xs text-[#98A2B3]">
                {formatDate(
                  appliedTanggalAwal,
                )}
                {" – "}
                {formatDate(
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



          {/* TABLE */}

          <div className="overflow-x-auto">

            <table className="w-full min-w-[900px]">

              <thead className="bg-[#F9FAFB]">

                <tr>

                  <th className="w-16 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    No
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Tenant / Lokasi
                  </th>


                  <th className="px-4 py-4 text-center text-xs font-medium text-[#667085]">
                    Total Masuk
                  </th>


                  <th className="px-4 py-4 text-center text-xs font-medium text-[#667085]">
                    Total Keluar
                  </th>


                  <th className="px-4 py-4 text-center text-xs font-medium text-[#667085]">
                    Kendaraan Dalam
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

                      const dalam =
                        item.totalMasuk -
                        item.totalKeluar;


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


                          <td className="px-4 py-4">

                            <p className="text-sm font-medium text-[#344054]">
                              {
                                item.tenant
                              }
                            </p>

                            <p className="mt-1 text-xs text-[#98A2B3]">
                              {
                                item.lokasi
                              }
                            </p>

                          </td>


                          <td className="px-4 py-4 text-center text-sm font-semibold text-[#0EA5E9]">
                            {
                              item.totalMasuk
                            }
                          </td>


                          <td className="px-4 py-4 text-center text-sm font-semibold text-[#12B76A]">
                            {
                              item.totalKeluar
                            }
                          </td>


                          <td className="px-4 py-4 text-center text-sm font-bold text-[#F79009]">
                            {
                              dalam
                            }
                          </td>

                        </tr>

                      );

                    },
                  )

                ) : (

                  <tr>

                    <td
                      colSpan={5}
                      className="
                        px-4
                        py-16
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Tidak ada data Check In & Check Out.
                    </td>

                  </tr>

                )}

              </tbody>



              {/* TOTAL */}

              {filteredData.length >
                0 && (

                <tfoot className="bg-[#F9FAFB]">

                  <tr>

                    <td
                      colSpan={2}
                      className="px-4 py-4 text-sm font-bold text-[#101828]"
                    >
                      TOTAL
                    </td>


                    <td className="px-4 py-4 text-center text-sm font-bold text-[#0EA5E9]">
                      {
                        totalMasuk
                      }
                    </td>


                    <td className="px-4 py-4 text-center text-sm font-bold text-[#12B76A]">
                      {
                        totalKeluar
                      }
                    </td>


                    <td className="px-4 py-4 text-center text-sm font-bold text-[#F79009]">
                      {
                        kendaraanDalam
                      }
                    </td>

                  </tr>

                </tfoot>

              )}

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