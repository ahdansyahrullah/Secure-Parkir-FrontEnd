import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Search,
  X,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";


type TiketGantungData = {
  id: number;

  lokasiParkir: string;
  tanggal: string;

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

  casual: number;
  member: number;
};


const initialData: TiketGantungData[] = [
  {
    id: 1,

    lokasiParkir: "Putra Perwira Sejati",
    tanggal: "2025-06-09",

    motor: 0,
    mobil: 0,
    valet: 0,
    free: 0,

    tamuInapMotor: 0,
    tamuInapMobil: 0,

    freeMotor: 0,
    freeMobil: 0,

    flatMotor: 0,
    flatMobil: 0,

    casual: 0,
    member: 0,
  },

  {
    id: 2,

    lokasiParkir: "Putra Perwira Sejati",
    tanggal: "2025-06-08",

    motor: 3,
    mobil: 2,
    valet: 1,
    free: 0,

    tamuInapMotor: 1,
    tamuInapMobil: 0,

    freeMotor: 0,
    freeMobil: 0,

    flatMotor: 1,
    flatMobil: 0,

    casual: 6,
    member: 2,
  },
];


const getTotal = (
  item: TiketGantungData,
): number => {
  return item.casual + item.member;
};


export default function DataTiketGantung() {
  const [data] =
    useState<TiketGantungData[]>(
      initialData,
    );


  const [tanggalAwal, setTanggalAwal] =
    useState("2025-06-01");

  const [tanggalAkhir, setTanggalAkhir] =
    useState("2025-06-09");


  const [
    appliedTanggalAwal,
    setAppliedTanggalAwal,
  ] = useState("2025-06-01");

  const [
    appliedTanggalAkhir,
    setAppliedTanggalAkhir,
  ] = useState("2025-06-09");


  const [lokasi, setLokasi] =
    useState("Semua Lokasi");

  const [appliedLokasi, setAppliedLokasi] =
    useState("Semua Lokasi");


  const [search, setSearch] =
    useState("");


  const [pageSize, setPageSize] =
    useState(10);

  const [currentPage, setCurrentPage] =
    useState(1);


  const [
    selectedData,
    setSelectedData,
  ] =
    useState<TiketGantungData | null>(
      null,
    );


  // ==========================
  // FILTER
  // ==========================

  const filteredData = useMemo(() => {
    const keyword = search
      .trim()
      .toLowerCase();

    return data.filter((item) => {
      const sesuaiTanggal =
        item.tanggal >=
          appliedTanggalAwal &&
        item.tanggal <=
          appliedTanggalAkhir;


      const sesuaiLokasi =
        appliedLokasi ===
          "Semua Lokasi" ||
        item.lokasiParkir ===
          appliedLokasi;


      const sesuaiPencarian =
        !keyword ||
        [
          item.lokasiParkir,
          item.tanggal,

          item.motor,
          item.mobil,
          item.valet,
          item.free,

          item.tamuInapMotor,
          item.tamuInapMobil,

          item.freeMotor,
          item.freeMobil,

          item.flatMotor,
          item.flatMobil,

          item.casual,
          item.member,

          getTotal(item),
        ].some((value) =>
          String(value)
            .toLowerCase()
            .includes(keyword),
        );


      return (
        sesuaiTanggal &&
        sesuaiLokasi &&
        sesuaiPencarian
      );
    });
  }, [
    data,
    search,
    appliedTanggalAwal,
    appliedTanggalAkhir,
    appliedLokasi,
  ]);


  // ==========================
  // PAGINATION
  // ==========================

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
    pageSize,
    appliedTanggalAwal,
    appliedTanggalAkhir,
    appliedLokasi,
  ]);


  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [
    currentPage,
    totalPages,
  ]);


  // ==========================
  // FILTER BUTTON
  // ==========================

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

    setAppliedLokasi(lokasi);
  };


  // ==========================
  // TOTAL
  // ==========================

  const totalMotor =
    filteredData.reduce(
      (total, item) =>
        total + item.motor,
      0,
    );


  const totalMobil =
    filteredData.reduce(
      (total, item) =>
        total + item.mobil,
      0,
    );


  const totalValet =
    filteredData.reduce(
      (total, item) =>
        total + item.valet,
      0,
    );


  const totalFree =
    filteredData.reduce(
      (total, item) =>
        total + item.free,
      0,
    );


  const totalTamuInapMotor =
    filteredData.reduce(
      (total, item) =>
        total +
        item.tamuInapMotor,
      0,
    );


  const totalTamuInapMobil =
    filteredData.reduce(
      (total, item) =>
        total +
        item.tamuInapMobil,
      0,
    );


  const totalFreeMotor =
    filteredData.reduce(
      (total, item) =>
        total +
        item.freeMotor,
      0,
    );


  const totalFreeMobil =
    filteredData.reduce(
      (total, item) =>
        total +
        item.freeMobil,
      0,
    );


  const totalFlatMotor =
    filteredData.reduce(
      (total, item) =>
        total +
        item.flatMotor,
      0,
    );


  const totalFlatMobil =
    filteredData.reduce(
      (total, item) =>
        total +
        item.flatMobil,
      0,
    );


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


  const grandTotal =
    totalCasual +
    totalMember;


  const startNumber =
    (currentPage - 1) *
    pageSize;


  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />

      <Navbar />


      <main className="ml-64 p-8">

        {/* =====================
            BREADCRUMB
        ====================== */}

        <p className="text-sm text-[#98A2B3]">
          Data Transaksi › Data Tiket Gantung
        </p>


        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Data Tiket Gantung
        </h1>



        {/* =====================
            FILTER
        ====================== */}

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

          {/* Tanggal Awal */}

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
                focus:ring-2
                focus:ring-[#0EA5E9]/10
              "
            />
          </div>


          {/* Tanggal Akhir */}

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
                focus:ring-2
                focus:ring-[#0EA5E9]/10
              "
            />
          </div>


          {/* Lokasi */}

          <div>
            <label className="mb-2 block text-xs font-medium text-[#667085]">
              Lokasi
            </label>

            <select
              value={lokasi}
              onChange={(event) =>
                setLokasi(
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
              <option value="Semua Lokasi">
                Semua Lokasi
              </option>

              <option value="Putra Perwira Sejati">
                Putra Perwira Sejati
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



        {/* =====================
            TABLE CARD
        ====================== */}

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
              border-b
              border-[#EAECF0]
              px-5
              py-5
            "
          >
            <h2 className="font-semibold text-[#101828]">
              Data Tiket Gantung
            </h2>
          </div>



          {/* SEARCH */}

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
                    focus:ring-2
                    focus:ring-[#0EA5E9]/10
                  "
                />

              </div>


              <p className="text-sm text-[#98A2B3]">
                {filteredData.length} data
              </p>

            </div>

          </div>



          {/* =====================
              TABLE
          ====================== */}

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1900px]">

              <thead className="bg-[#F9FAFB]">

                <tr>

                  {[
                    "No",
                    "Lokasi Parkir",
                    "Tanggal",

                    "Motor",
                    "Mobil",
                    "Valet",
                    "Free",

                    "Tamu Inap Motor",
                    "Tamu Inap Mobil",

                    "Free Motor",
                    "Free Mobil",

                    "Flat Motor",
                    "Flat Mobil",

                    "Casual",
                    "Member",
                    "Total",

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
                          [
                            "Motor",
                            "Mobil",
                            "Valet",
                            "Free",
                            "Tamu Inap Motor",
                            "Tamu Inap Mobil",
                            "Free Motor",
                            "Free Mobil",
                            "Flat Motor",
                            "Flat Mobil",
                            "Casual",
                            "Member",
                            "Total",
                            "Opsi",
                          ].includes(
                            heading,
                          )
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

                {paginatedData.length > 0 ? (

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
                          {item.lokasiParkir}
                        </td>


                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.tanggal}
                        </td>


                        <td className="px-4 py-5 text-center text-sm">
                          {item.motor}
                        </td>


                        <td className="px-4 py-5 text-center text-sm">
                          {item.mobil}
                        </td>


                        <td className="px-4 py-5 text-center text-sm">
                          {item.valet}
                        </td>


                        <td className="px-4 py-5 text-center text-sm">
                          {item.free}
                        </td>


                        <td className="px-4 py-5 text-center text-sm">
                          {item.tamuInapMotor}
                        </td>


                        <td className="px-4 py-5 text-center text-sm">
                          {item.tamuInapMobil}
                        </td>


                        <td className="px-4 py-5 text-center text-sm">
                          {item.freeMotor}
                        </td>


                        <td className="px-4 py-5 text-center text-sm">
                          {item.freeMobil}
                        </td>


                        <td className="px-4 py-5 text-center text-sm">
                          {item.flatMotor}
                        </td>


                        <td className="px-4 py-5 text-center text-sm">
                          {item.flatMobil}
                        </td>


                        <td className="px-4 py-5 text-center">
                          <span
                            className="
                              inline-flex
                              min-w-8
                              justify-center
                              rounded-full
                              bg-[#EFF8FF]
                              px-2.5
                              py-1
                              text-xs
                              font-semibold
                              text-[#026AA2]
                            "
                          >
                            {item.casual}
                          </span>
                        </td>


                        <td className="px-4 py-5 text-center">
                          <span
                            className="
                              inline-flex
                              min-w-8
                              justify-center
                              rounded-full
                              bg-[#F4F3FF]
                              px-2.5
                              py-1
                              text-xs
                              font-semibold
                              text-[#5925DC]
                            "
                          >
                            {item.member}
                          </span>
                        </td>


                        <td className="px-4 py-5 text-center">
                          <span
                            className={`
                              inline-flex
                              min-w-9
                              justify-center
                              rounded-full
                              px-2.5
                              py-1
                              text-xs
                              font-semibold
                              ${
                                getTotal(
                                  item,
                                ) > 0
                                  ? "bg-[#FEF3F2] text-[#B42318]"
                                  : "bg-[#ECFDF3] text-[#027A48]"
                              }
                            `}
                          >
                            {getTotal(
                              item,
                            )}
                          </span>
                        </td>


                        <td className="px-4 py-5">

                          <div className="flex justify-center">

                            <button
                              type="button"
                              title="Lihat detail"
                              onClick={() =>
                                setSelectedData(
                                  item,
                                )
                              }
                              className="
                                text-[#0EA5E9]
                                transition
                                hover:text-[#0284C7]
                              "
                            >
                              <Eye size={18} />
                            </button>

                          </div>

                        </td>

                      </tr>

                    ),
                  )

                ) : (

                  <tr>

                    <td
                      colSpan={17}
                      className="
                        px-4
                        py-16
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Tidak ada data tiket gantung tersedia.
                    </td>

                  </tr>

                )}

              </tbody>



              {/* =====================
                  TOTAL FOOTER
              ====================== */}

              {filteredData.length > 0 && (

                <tfoot className="bg-[#F9FAFB]">

                  <tr className="font-semibold text-[#344054]">

                    <td
                      colSpan={3}
                      className="px-4 py-4 text-sm"
                    >
                      TOTAL
                    </td>


                    {[
                      totalMotor,
                      totalMobil,
                      totalValet,
                      totalFree,

                      totalTamuInapMotor,
                      totalTamuInapMobil,

                      totalFreeMotor,
                      totalFreeMobil,

                      totalFlatMotor,
                      totalFlatMobil,

                      totalCasual,
                      totalMember,
                      grandTotal,
                    ].map(
                      (
                        total,
                        index,
                      ) => (

                        <td
                          key={index}
                          className="
                            px-4
                            py-4
                            text-center
                            text-sm
                          "
                        >
                          {total}
                        </td>

                      ),
                    )}


                    <td />

                  </tr>

                </tfoot>

              )}

            </table>

          </div>



          {/* =====================
              PAGINATION
          ====================== */}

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
                <ChevronRight size={16} />
              </button>

            </div>

          </div>

        </section>

      </main>



      {/* =====================
          DETAIL MODAL
      ====================== */}

      {selectedData && (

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

          <div
            className="
              w-full
              max-w-2xl
              rounded-2xl
              bg-white
              shadow-xl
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
                px-6
                py-5
              "
            >

              <div>

                <h2 className="text-lg font-semibold text-[#101828]">
                  Detail Tiket Gantung
                </h2>


                <p className="mt-1 text-sm text-[#98A2B3]">
                  {selectedData.lokasiParkir} ·{" "}
                  {selectedData.tanggal}
                </p>

              </div>


              <button
                type="button"
                onClick={() =>
                  setSelectedData(null)
                }
                className="
                  rounded-lg
                  p-2
                  text-[#667085]
                  hover:bg-[#F2F4F7]
                "
              >
                <X size={20} />
              </button>

            </div>



            {/* CONTENT */}

            <div className="p-6">

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">

                {[
                  [
                    "Motor",
                    selectedData.motor,
                  ],

                  [
                    "Mobil",
                    selectedData.mobil,
                  ],

                  [
                    "Valet",
                    selectedData.valet,
                  ],

                  [
                    "Free",
                    selectedData.free,
                  ],

                  [
                    "Tamu Inap Motor",
                    selectedData.tamuInapMotor,
                  ],

                  [
                    "Tamu Inap Mobil",
                    selectedData.tamuInapMobil,
                  ],

                  [
                    "Free Motor",
                    selectedData.freeMotor,
                  ],

                  [
                    "Free Mobil",
                    selectedData.freeMobil,
                  ],

                  [
                    "Flat Motor",
                    selectedData.flatMotor,
                  ],

                  [
                    "Flat Mobil",
                    selectedData.flatMobil,
                  ],

                ].map(
                  ([label, value]) => (

                    <div
                      key={String(label)}
                      className="
                        rounded-xl
                        bg-[#F9FAFB]
                        p-4
                      "
                    >

                      <p className="text-xs text-[#667085]">
                        {label}
                      </p>


                      <p className="mt-2 text-lg font-semibold text-[#101828]">
                        {value}
                      </p>

                    </div>

                  ),
                )}

              </div>



              {/* TOTAL TIKET */}

              <div
                className="
                  mt-5
                  grid
                  grid-cols-3
                  overflow-hidden
                  rounded-xl
                  border
                  border-[#EAECF0]
                "
              >

                <div className="p-4">

                  <p className="text-xs text-[#667085]">
                    Casual
                  </p>

                  <p className="mt-2 text-xl font-bold text-[#026AA2]">
                    {selectedData.casual}
                  </p>

                </div>


                <div
                  className="
                    border-x
                    border-[#EAECF0]
                    p-4
                  "
                >

                  <p className="text-xs text-[#667085]">
                    Member
                  </p>

                  <p className="mt-2 text-xl font-bold text-[#5925DC]">
                    {selectedData.member}
                  </p>

                </div>


                <div className="p-4">

                  <p className="text-xs text-[#667085]">
                    Total
                  </p>

                  <p className="mt-2 text-xl font-bold text-[#B42318]">
                    {getTotal(
                      selectedData,
                    )}
                  </p>

                </div>

              </div>

            </div>



            {/* FOOTER */}

            <div
              className="
                flex
                justify-end
                border-t
                border-[#EAECF0]
                px-6
                py-4
              "
            >

              <button
                type="button"
                onClick={() =>
                  setSelectedData(null)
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
                Tutup
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}