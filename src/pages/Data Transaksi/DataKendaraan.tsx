import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Download,
  ImageOff,
  Search,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";


type JenisKendaraan =
  | "MOTOR"
  | "MOBIL"
  | "VALET"
  | "MOTOR INAP"
  | "MOBIL INAP";

type Pembayaran =
  | "Cash"
  | "E-Money"
  | "QRIS"
  | "Member";

type DataKendaraanType = {
  id: number;
  kodeTransaksi: string;
  tanggalMasuk: string;
  tanggalKeluar: string | null;
  jenisKendaraan: JenisKendaraan;
  noPolisi: string;
  pembayaran: Pembayaran;

  camIn1: string | null;
  camIn2: string | null;
  camOut1: string | null;
  camOut2: string | null;
};


const initialData: DataKendaraanType[] = [
  {
    id: 1,
    kodeTransaksi: "TRX-PPS-250609-000001",
    tanggalMasuk: "2025-06-09T08:10:00",
    tanggalKeluar: "2025-06-09T10:25:00",
    jenisKendaraan: "MOTOR",
    noPolisi: "B 1234 ABC",
    pembayaran: "Cash",

    /*
     * Sementara null karena belum ada
     * foto asli dari backend/camera.
     */
    camIn1: null,
    camIn2: null,
    camOut1: null,
    camOut2: null,
  },

  {
    id: 2,
    kodeTransaksi: "TRX-PPS-250609-000002",
    tanggalMasuk: "2025-06-09T09:15:00",

    // Kendaraan masih berada di area parkir.
    tanggalKeluar: null,

    jenisKendaraan: "MOBIL",
    noPolisi: "B 5678 DEF",
    pembayaran: "E-Money",

    camIn1: null,
    camIn2: null,

    // Belum keluar, sehingga foto keluar belum ada.
    camOut1: null,
    camOut2: null,
  },
];


const formatTanggal = (
  value: string | null,
): string => {
  if (!value) {
    return "-";
  }

  return new Date(value).toLocaleString(
    "id-ID",
    {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    },
  );
};


export default function DataKendaraan() {
  const [data] =
    useState<DataKendaraanType[]>(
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

  const [pageSize, setPageSize] =
    useState(10);

  const [currentPage, setCurrentPage] =
    useState(1);

  const [
    selectedTransaction,
    setSelectedTransaction,
  ] =
    useState<DataKendaraanType | null>(
      initialData[0] ?? null,
    );


  /*
   * =========================
   * FILTER DATA
   * =========================
   */

  const filteredData = useMemo(() => {
    const keyword = search
      .trim()
      .toLowerCase();

    return data.filter((item) => {
      const tanggalMasuk =
        item.tanggalMasuk.slice(0, 10);

      const matchesTanggal =
        tanggalMasuk >=
          appliedTanggalAwal &&
        tanggalMasuk <=
          appliedTanggalAkhir;

      const matchesSearch =
        !keyword ||
        [
          item.kodeTransaksi,
          item.tanggalMasuk,
          item.tanggalKeluar ?? "",
          item.jenisKendaraan,
          item.noPolisi,
          item.pembayaran,
        ].some((value) =>
          String(value)
            .toLowerCase()
            .includes(keyword),
        );

      return (
        matchesTanggal &&
        matchesSearch
      );
    });
  }, [
    data,
    search,
    appliedTanggalAwal,
    appliedTanggalAkhir,
  ]);


  /*
   * =========================
   * PAGINATION
   * =========================
   */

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


  /*
   * =========================
   * FILTER BUTTON
   * =========================
   */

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


  /*
   * =========================
   * EXPORT
   * =========================
   */

  const handleExport = () => {
    const headers = [
      "No",
      "Kode Transaksi",
      "Tanggal Masuk",
      "Tanggal Keluar",
      "Jenis Kendaraan",
      "No Polisi",
      "Pembayaran",
    ];

    const rows = filteredData.map(
      (item, index) => [
        index + 1,
        item.kodeTransaksi,
        item.tanggalMasuk,
        item.tanggalKeluar ?? "-",
        item.jenisKendaraan,
        item.noPolisi,
        item.pembayaran,
      ],
    );


    const escapeCSV = (
      value: string | number,
    ) => {
      return `"${String(value).replace(
        /"/g,
        '""',
      )}"`;
    };


    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map(escapeCSV)
          .join(","),
      )
      .join("\n");


    const blob = new Blob(
      [`\uFEFF${csvContent}`],
      {
        type: "text/csv;charset=utf-8;",
      },
    );


    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");


    link.href = url;

    link.download =
      "data-kendaraan.csv";


    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);


    URL.revokeObjectURL(url);
  };


  const startNumber =
    (currentPage - 1) *
    pageSize;


  /*
   * =========================
   * COMPONENT FOTO
   * =========================
   */

  const CameraPreview = ({
    title,
    src,
  }: {
    title: string;
    src: string | null;
  }) => {
    return (
      <div>
        <div
          className="
            mb-2
            flex
            items-center
            gap-2
          "
        >
          <Camera
            size={15}
            className="text-[#0EA5E9]"
          />

          <p
            className="
              text-sm
              font-medium
              text-[#344054]
            "
          >
            {title}
          </p>
        </div>


        <div
          className="
            flex
            h-[175px]
            w-full
            items-center
            justify-center
            overflow-hidden
            rounded-xl
            border
            border-[#EAECF0]
            bg-[#F9FAFB]
          "
        >
          {src ? (
            <img
              src={src}
              alt={title}
              className="
                h-full
                w-full
                object-cover
              "
            />
          ) : (
            <div
              className="
                flex
                flex-col
                items-center
                gap-2
                text-[#98A2B3]
              "
            >
              <ImageOff size={25} />

              <span className="text-xs">
                Belum ada gambar
              </span>
            </div>
          )}
        </div>
      </div>
    );
  };


  return (
    <div
      className="
        min-h-screen
        bg-[#F7F8FA]
      "
    >
      <Sidebar />

      <Navbar />


      <main className="ml-64 p-8">
        {/* BREADCRUMB */}

        <p
          className="
            text-sm
            text-[#98A2B3]
          "
        >
          Data Transaksi › Data Kendaraan
        </p>


        <h1
          className="
            mt-2
            text-2xl
            font-bold
            text-[#101828]
          "
        >
          Data Kendaraan
        </h1>


        {/* ======================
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


        {/* ======================
            DATA TABLE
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
              Data Kendaraan
            </h2>


            <button
              type="button"
              onClick={handleExport}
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
              <Download size={16} />

              Excel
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
            <div
              className="
                flex
                items-center
                gap-2
              "
            >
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
                    outline-none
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
                min-w-[1100px]
              "
            >
              <thead className="bg-[#F9FAFB]">
                <tr>
                  {[
                    "No",
                    "Kode Transaksi",
                    "Tanggal Masuk",
                    "Tanggal Keluar",
                    "Jenis Kendaraan",
                    "No Polisi",
                    "Pembayaran",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="
                        whitespace-nowrap
                        px-4
                        py-4
                        text-left
                        text-xs
                        font-medium
                        text-[#667085]
                      "
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>


              <tbody>
                {paginatedData.length >
                0 ? (
                  paginatedData.map(
                    (item, index) => (
                      <tr
                        key={item.id}
                        onClick={() =>
                          setSelectedTransaction(
                            item,
                          )
                        }
                        className={`
                          cursor-pointer
                          border-b
                          border-[#F2F4F7]
                          transition
                          ${
                            selectedTransaction
                              ?.id === item.id
                              ? "bg-[#F0F9FF]"
                              : "hover:bg-[#F9FAFB]"
                          }
                        `}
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
                            font-medium
                            text-[#344054]
                          "
                        >
                          {
                            item.kodeTransaksi
                          }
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
                          {formatTanggal(
                            item.tanggalMasuk,
                          )}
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
                          {formatTanggal(
                            item.tanggalKeluar,
                          )}
                        </td>


                        <td
                          className="
                            px-4
                            py-5
                          "
                        >
                          <span
                            className="
                              rounded-full
                              bg-[#EFF8FF]
                              px-2.5
                              py-1
                              text-xs
                              font-medium
                              text-[#026AA2]
                            "
                          >
                            {
                              item.jenisKendaraan
                            }
                          </span>
                        </td>


                        <td
                          className="
                            whitespace-nowrap
                            px-4
                            py-5
                            text-sm
                            font-medium
                            text-[#344054]
                          "
                        >
                          {item.noPolisi}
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
                          {item.pembayaran}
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
                      Tidak ada data kendaraan
                      tersedia.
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
                <ChevronRight
                  size={16}
                />
              </button>
            </div>
          </div>
        </section>


        {/* ======================
            TAMPILAN GAMBAR
        ====================== */}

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
              flex-wrap
              items-center
              justify-between
              gap-4
            "
          >
            <div>
              <h2
                className="
                  font-semibold
                  text-[#101828]
                "
              >
                Tampilan Gambar
              </h2>

              <p
                className="
                  mt-1
                  text-sm
                  text-[#98A2B3]
                "
              >
                Pilih transaksi untuk
                melihat foto kendaraan.
              </p>
            </div>


            <select
              value={
                selectedTransaction
                  ?.id ?? ""
              }
              onChange={(event) => {
                const id = Number(
                  event.target.value,
                );

                const selected =
                  data.find(
                    (item) =>
                      item.id === id,
                  ) ?? null;

                setSelectedTransaction(
                  selected,
                );
              }}
              className="
                min-w-[280px]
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
              <option value="">
                - Pilih Transaksi -
              </option>

              {data.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.kodeTransaksi} —{" "}
                  {item.noPolisi}
                </option>
              ))}
            </select>
          </div>


          {selectedTransaction ? (
            <>
              {/* INFO TRANSAKSI */}

              <div
                className="
                  mt-5
                  grid
                  grid-cols-4
                  gap-3
                  rounded-xl
                  bg-[#F9FAFB]
                  p-4
                "
              >
                <div>
                  <p className="text-xs text-[#98A2B3]">
                    Kode Transaksi
                  </p>

                  <p className="mt-1 text-sm font-medium text-[#344054]">
                    {
                      selectedTransaction.kodeTransaksi
                    }
                  </p>
                </div>


                <div>
                  <p className="text-xs text-[#98A2B3]">
                    No Polisi
                  </p>

                  <p className="mt-1 text-sm font-medium text-[#344054]">
                    {
                      selectedTransaction.noPolisi
                    }
                  </p>
                </div>


                <div>
                  <p className="text-xs text-[#98A2B3]">
                    Jenis Kendaraan
                  </p>

                  <p className="mt-1 text-sm font-medium text-[#344054]">
                    {
                      selectedTransaction.jenisKendaraan
                    }
                  </p>
                </div>


                <div>
                  <p className="text-xs text-[#98A2B3]">
                    Status
                  </p>

                  <span
                    className={`
                      mt-1
                      inline-flex
                      rounded-full
                      px-2.5
                      py-1
                      text-xs
                      font-medium
                      ${
                        selectedTransaction
                          .tanggalKeluar
                          ? "bg-[#ECFDF3] text-[#027A48]"
                          : "bg-[#FFFAEB] text-[#B54708]"
                      }
                    `}
                  >
                    {selectedTransaction
                      .tanggalKeluar
                      ? "Sudah Keluar"
                      : "Masih Parkir"}
                  </span>
                </div>
              </div>


              {/* CAMERAS */}

              <div
                className="
                  mt-5
                  grid
                  grid-cols-2
                  gap-5
                "
              >
                <CameraPreview
                  title="Cam In 1"
                  src={
                    selectedTransaction.camIn1
                  }
                />

                <CameraPreview
                  title="Cam In 2"
                  src={
                    selectedTransaction.camIn2
                  }
                />

                <CameraPreview
                  title="Cam Out 1"
                  src={
                    selectedTransaction.camOut1
                  }
                />

                <CameraPreview
                  title="Cam Out 2"
                  src={
                    selectedTransaction.camOut2
                  }
                />
              </div>
            </>
          ) : (
            <div
              className="
                mt-5
                flex
                h-52
                flex-col
                items-center
                justify-center
                gap-3
                rounded-xl
                bg-[#F9FAFB]
                text-[#98A2B3]
              "
            >
              <Camera size={30} />

              <p className="text-sm">
                Pilih transaksi untuk
                melihat foto kendaraan.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}