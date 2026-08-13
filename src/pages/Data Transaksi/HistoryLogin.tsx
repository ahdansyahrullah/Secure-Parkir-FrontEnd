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


type LevelUser =
  | "Administrator"
  | "Kasir"
  | "Management"
  | "Accounting";

type AksiLogin =
  | "Login system"
  | "Logout";

type HistoryLoginData = {
  id: number;
  nama: string;
  tanggal: string;
  level: LevelUser;
  aksi: AksiLogin;
};


const initialData: HistoryLoginData[] = [
  {
    id: 1,
    nama: "Superadmin",
    tanggal: "2025-06-09T09:21:14",
    level: "Administrator",
    aksi: "Login system",
  },
  {
    id: 2,
    nama: "Kasir01",
    tanggal: "2025-06-09T08:00:52",
    level: "Kasir",
    aksi: "Login system",
  },
  {
    id: 3,
    nama: "Superadmin",
    tanggal: "2025-06-08T18:45:33",
    level: "Administrator",
    aksi: "Logout",
  },
];


const formatTanggal = (
  value: string,
): string => {
  return new Date(value).toLocaleString(
    "id-ID",
    {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    },
  );
};


export default function HistoryLogin() {
  const [data] =
    useState<HistoryLoginData[]>(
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


  const filteredData = useMemo(() => {
    const keyword = search
      .trim()
      .toLowerCase();

    return data.filter((item) => {
      const tanggal =
        item.tanggal.slice(0, 10);

      const sesuaiTanggal =
        tanggal >=
          appliedTanggalAwal &&
        tanggal <=
          appliedTanggalAkhir;

      const sesuaiSearch =
        !keyword ||
        [
          item.id,
          item.nama,
          item.tanggal,
          item.level,
          item.aksi,
        ].some((value) =>
          String(value)
            .toLowerCase()
            .includes(keyword),
        );

      return (
        sesuaiTanggal &&
        sesuaiSearch
      );
    });
  }, [
    data,
    search,
    appliedTanggalAwal,
    appliedTanggalAkhir,
  ]);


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
    (currentPage - 1) * pageSize;


  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <Navbar />

      <main className="ml-64 p-8">

        {/* Breadcrumb */}
        <p className="text-sm text-[#98A2B3]">
          Data Transaksi › History Login
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Data History Login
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
          "
        >

          {/* Header */}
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
            <h2 className="font-semibold text-[#101828]">
              History Login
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


          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">

              <thead className="bg-[#F9FAFB]">
                <tr>
                  <th className="w-16 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    No
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    ID
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Nama
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Tanggal
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Level
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Aksi
                  </th>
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
                          last:border-b-0
                          hover:bg-[#F9FAFB]
                        "
                      >
                        <td className="px-4 py-5 text-sm text-[#98A2B3]">
                          {startNumber +
                            index +
                            1}
                        </td>

                        <td className="px-4 py-5 text-sm font-medium text-[#344054]">
                          {item.id}
                        </td>

                        <td className="px-4 py-5 text-sm text-[#344054]">
                          {item.nama}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {formatTanggal(
                            item.tanggal,
                          )}
                        </td>

                        <td className="px-4 py-5">
                          <span
                            className={`
                              inline-flex
                              rounded-full
                              px-2.5
                              py-1
                              text-xs
                              font-medium
                              ${
                                item.level ===
                                "Administrator"
                                  ? "bg-[#F4F3FF] text-[#5925DC]"
                                  : item.level ===
                                      "Kasir"
                                    ? "bg-[#EFF8FF] text-[#026AA2]"
                                    : item.level ===
                                        "Management"
                                      ? "bg-[#ECFDF3] text-[#027A48]"
                                      : "bg-[#FFF6ED] text-[#C4320A]"
                              }
                            `}
                          >
                            {item.level}
                          </span>
                        </td>

                        <td className="px-4 py-5">
                          <span
                            className={`
                              inline-flex
                              rounded-full
                              px-2.5
                              py-1
                              text-xs
                              font-medium
                              ${
                                item.aksi ===
                                "Login system"
                                  ? "bg-[#ECFDF3] text-[#027A48]"
                                  : "bg-[#FEF3F2] text-[#B42318]"
                              }
                            `}
                          >
                            {item.aksi}
                          </span>
                        </td>
                      </tr>
                    ),
                  )
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="
                        px-4
                        py-16
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Tidak ada data history login tersedia.
                    </td>
                  </tr>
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