import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  Printer,
  Search,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";


type StokKartuData = {
  id: number;
  tanggal: string;
  totalPembelian: number;
  totalPenjualan: number;
};


type StokKartuWithStock =
  StokKartuData & {
    sisaStok: number;
  };


const initialData: StokKartuData[] = [
  {
    id: 1,
    tanggal: "2025-06-01",
    totalPembelian: 100,
    totalPenjualan: 85,
  },
  {
    id: 2,
    tanggal: "2025-06-02",
    totalPembelian: 0,
    totalPenjualan: 12,
  },
];


export default function DataStokKartu() {

  const [data] =
    useState<StokKartuData[]>(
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

  const [search, setSearch] =
    useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [pageSize, setPageSize] =
    useState(10);


  /*
   * Hitung stok secara kumulatif.
   *
   * Contoh:
   *
   * 01 Jun
   * 0 + 100 - 85 = 15
   *
   * 02 Jun
   * 15 + 0 - 12 = 3
   */
  const dataWithStock =
    useMemo<StokKartuWithStock[]>(
      () => {

        const sortedData = [...data].sort(
          (a, b) =>
            a.tanggal.localeCompare(
              b.tanggal,
            ),
        );

        let currentStock = 0;

        return sortedData.map(
          (item) => {

            currentStock =
              currentStock +
              item.totalPembelian -
              item.totalPenjualan;

            return {
              ...item,
              sisaStok: currentStock,
            };

          },
        );

      },
      [data],
    );


  const filteredData = useMemo(
    () => {

      const keyword = search
        .trim()
        .toLowerCase();

      return dataWithStock.filter(
        (item) => {

          const matchesTanggal =
            item.tanggal >=
              appliedTanggalAwal &&
            item.tanggal <=
              appliedTanggalAkhir;

          const matchesSearch =
            !keyword ||
            [
              item.tanggal,
              item.totalPembelian,
              item.totalPenjualan,
              item.sisaStok,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(keyword),
            );

          return (
            matchesTanggal &&
            matchesSearch
          );

        },
      );

    },
    [
      dataWithStock,
      appliedTanggalAwal,
      appliedTanggalAkhir,
      search,
    ],
  );


  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredData.length / pageSize,
    ),
  );


  const paginatedData = useMemo(
    () => {

      const startIndex =
        (currentPage - 1) *
        pageSize;

      return filteredData.slice(
        startIndex,
        startIndex + pageSize,
      );

    },
    [
      filteredData,
      currentPage,
      pageSize,
    ],
  );


  useEffect(() => {
    setCurrentPage(1);
  }, [
    search,
    appliedTanggalAwal,
    appliedTanggalAkhir,
    pageSize,
  ]);


  useEffect(() => {

    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }

  }, [
    currentPage,
    totalPages,
  ]);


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

  };


  const handlePrint = () => {
    window.print();
  };


  const startNumber =
    (currentPage - 1) *
    pageSize;


  const totalPembelian =
    filteredData.reduce(
      (total, item) =>
        total +
        item.totalPembelian,
      0,
    );


  const totalPenjualan =
    filteredData.reduce(
      (total, item) =>
        total +
        item.totalPenjualan,
      0,
    );


  const stokTerakhir =
    filteredData.length > 0
      ? filteredData[
          filteredData.length - 1
        ].sisaStok
      : 0;


  return (

    <div className="min-h-screen bg-[#F7F8FA]">

      <Sidebar />

      <Navbar />


      <main className="ml-64 p-8">

        {/* Breadcrumb */}

        <p className="text-sm text-[#98A2B3]">

          Data Transaksi › Data Stok Kartu

        </p>


        <h1
          className="
            mt-2
            text-2xl
            font-bold
            text-[#101828]
          "
        >

          Data Stok Kartu

        </h1>



        {/* FILTER TANGGAL */}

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

            <label
              className="
                mb-2
                block
                text-xs
                font-medium
                text-[#667085]
              "
            >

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


          <div>

            <label
              className="
                mb-2
                block
                text-xs
                font-medium
                text-[#667085]
              "
            >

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



        {/* TABLE CARD */}

        <section
          className="
            mt-5
            overflow-hidden
            rounded-2xl
            border
            border-[#EAECF0]
            bg-white
            shadow-[0_1px_2px_rgba(16,24,40,0.04)]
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

            <h2
              className="
                font-semibold
                text-[#101828]
              "
            >

              Laporan Stok Kartu

            </h2>


            <button
              type="button"
              onClick={handlePrint}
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
                transition
                hover:bg-[#F9FAFB]
              "
            >

              <Printer size={16} />

              Cetak

            </button>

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
                  focus:border-[#0EA5E9]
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


              <span
                className="
                  text-sm
                  text-[#667085]
                "
              >

                data per halaman

              </span>

            </div>


            <div
              className="
                flex
                items-center
                gap-4
              "
            >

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
                    text-[#344054]
                    outline-none
                    placeholder:text-[#98A2B3]
                    focus:border-[#0EA5E9]
                    focus:ring-2
                    focus:ring-[#0EA5E9]/10
                  "
                />

              </div>


              <p
                className="
                  whitespace-nowrap
                  text-sm
                  text-[#98A2B3]
                "
              >

                {filteredData.length} data

              </p>

            </div>

          </div>



          {/* TABLE */}

          <div className="overflow-x-auto">

            <table
              className="
                w-full
                min-w-[850px]
              "
            >

              <thead className="bg-[#F9FAFB]">

                <tr>

                  <th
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
                    className="
                      px-4
                      py-4
                      text-left
                      text-xs
                      font-medium
                      text-[#667085]
                    "
                  >

                    Tanggal

                  </th>


                  <th
                    className="
                      px-4
                      py-4
                      text-left
                      text-xs
                      font-medium
                      text-[#667085]
                    "
                  >

                    Total Pembelian

                  </th>


                  <th
                    className="
                      px-4
                      py-4
                      text-left
                      text-xs
                      font-medium
                      text-[#667085]
                    "
                  >

                    Total Penjualan

                  </th>


                  <th
                    className="
                      px-4
                      py-4
                      text-left
                      text-xs
                      font-medium
                      text-[#667085]
                    "
                  >

                    Sisa Stok

                  </th>

                </tr>

              </thead>


              <tbody>

                {paginatedData.length >
                0 ? (

                  paginatedData.map(
                    (item, index) => (

                      <tr
                        key={item.id}
                        className="
                          border-b
                          border-[#F2F4F7]
                          transition
                          last:border-b-0
                          hover:bg-[#F9FAFB]
                        "
                      >

                        <td
                          className="
                            px-4
                            py-5
                            text-sm
                            text-[#98A2B3]
                          "
                        >

                          {startNumber +
                            index +
                            1}

                        </td>


                        <td
                          className="
                            whitespace-nowrap
                            px-4
                            py-5
                            text-sm
                            text-[#344054]
                          "
                        >

                          {item.tanggal}

                        </td>


                        <td
                          className="
                            px-4
                            py-5
                            text-sm
                            text-[#344054]
                          "
                        >

                          {item.totalPembelian}

                        </td>


                        <td
                          className="
                            px-4
                            py-5
                            text-sm
                            text-[#344054]
                          "
                        >

                          {item.totalPenjualan}

                        </td>


                        <td className="px-4 py-5">

                          <span
                            className={`
                              inline-flex
                              min-w-10
                              justify-center
                              rounded-full
                              px-2.5
                              py-1
                              text-xs
                              font-semibold
                              ${
                                item.sisaStok <=
                                5
                                  ? "bg-[#FEF3F2] text-[#B42318]"
                                  : item.sisaStok <=
                                      20
                                    ? "bg-[#FFFAEB] text-[#B54708]"
                                    : "bg-[#ECFDF3] text-[#027A48]"
                              }
                            `}
                          >

                            {item.sisaStok}

                          </span>

                        </td>

                      </tr>

                    ),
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

                      Tidak ada data stok kartu
                      tersedia.

                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>



          {/* SUMMARY */}

          <div
            className="
              grid
              grid-cols-3
              border-t
              border-[#EAECF0]
              bg-[#F9FAFB]
            "
          >

            <div
              className="
                border-r
                border-[#EAECF0]
                px-5
                py-4
              "
            >

              <p
                className="
                  text-xs
                  text-[#667085]
                "
              >

                Total Pembelian

              </p>


              <p
                className="
                  mt-1
                  text-lg
                  font-semibold
                  text-[#101828]
                "
              >

                {totalPembelian} Kartu

              </p>

            </div>


            <div
              className="
                border-r
                border-[#EAECF0]
                px-5
                py-4
              "
            >

              <p
                className="
                  text-xs
                  text-[#667085]
                "
              >

                Total Penjualan

              </p>


              <p
                className="
                  mt-1
                  text-lg
                  font-semibold
                  text-[#101828]
                "
              >

                {totalPenjualan} Kartu

              </p>

            </div>


            <div className="px-5 py-4">

              <p
                className="
                  text-xs
                  text-[#667085]
                "
              >

                Stok Terakhir

              </p>


              <p
                className={`
                  mt-1
                  text-lg
                  font-semibold
                  ${
                    stokTerakhir <= 5
                      ? "text-[#B42318]"
                      : "text-[#027A48]"
                  }
                `}
              >

                {stokTerakhir} Kartu

              </p>

            </div>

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

            <p
              className="
                text-sm
                text-[#98A2B3]
              "
            >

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
                  transition
                  hover:bg-[#F9FAFB]
                  disabled:cursor-not-allowed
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
                  transition
                  hover:bg-[#F9FAFB]
                  disabled:cursor-not-allowed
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