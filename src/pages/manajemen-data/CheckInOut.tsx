import {
  type FormEvent,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  CalendarDays,
  Camera,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Plus,
  Printer,
  Search,
  Trash2,
  X,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

type JenisKendaraan =
  | "MOTOR"
  | "MOBIL"
  | "VALET"
  | "MOTOR INAP"
  | "MOBIL INAP";

type StatusKendaraan = "CHECK IN" | "CHECK OUT";

type DataCheckInOut = {
  id: number;
  noTiket: string;
  noKartu: string;
  jenisKendaraan: JenisKendaraan;
  tanggalCheckIn: string;
  tanggalCheckOut: string | null;
  kodeTenant: string;
  note: string;
  nomorKendaraan: string;
  telepon: string;
  status: StatusKendaraan;
  photoIn: string;
  photoOut: string;
  durasiInap: string;
};

type FormCheckIn = {
  noKartu: string;
  jenisKendaraan: JenisKendaraan;
  tanggalCheckIn: string;
  kodeTenant: string;
  note: string;
  nomorKendaraan: string;
  telepon: string;
  photoIn: string;
};

const kodeJenisKendaraan: Record<JenisKendaraan, string> = {
  MOTOR: "MTR",
  MOBIL: "MBL",
  VALET: "VLT",
  "MOTOR INAP": "MIN",
  "MOBIL INAP": "MBI",
};

const formatInputDateTime = (date: Date = new Date()): string => {
  const timezoneOffset = date.getTimezoneOffset() * 60_000;

  return new Date(date.getTime() - timezoneOffset)
    .toISOString()
    .slice(0, 16);
};

const getToday = (): string => {
  return formatInputDateTime().slice(0, 10);
};

const getFirstDateOfMonth = (): string => {
  const date = new Date();

  date.setDate(1);

  return formatInputDateTime(date).slice(0, 10);
};

const generateNoTiket = (
  jenisKendaraan: JenisKendaraan,
): string => {
  const date = new Date();

  const tahun = String(date.getFullYear()).slice(-2);
  const bulan = String(date.getMonth() + 1).padStart(2, "0");
  const tanggal = String(date.getDate()).padStart(2, "0");

  const jam = String(date.getHours()).padStart(2, "0");
  const menit = String(date.getMinutes()).padStart(2, "0");
  const detik = String(date.getSeconds()).padStart(2, "0");

  const kodeAcak = Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase();

  return [
    "TKT",
    "PPS",
    `${tahun}${bulan}${tanggal}`,
    kodeJenisKendaraan[jenisKendaraan],
    `${jam}${menit}${detik}`,
    kodeAcak,
  ].join("-");
};

const calculateDuration = (
  checkIn: string,
  checkOut: string,
): string => {
  const checkInTime = new Date(checkIn).getTime();
  const checkOutTime = new Date(checkOut).getTime();

  const difference = Math.max(
    0,
    checkOutTime - checkInTime,
  );

  const totalMinutes = Math.floor(difference / 60_000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return `${minutes} menit`;
  }

  return `${hours} jam ${minutes} menit`;
};

const formatDateTime = (value: string | null): string => {
  if (!value) {
    return "-";
  }

  return new Date(value).toLocaleString("id-ID", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const initialData: DataCheckInOut[] = [];

const initialForm: FormCheckIn = {
  noKartu: "",
  jenisKendaraan: "MOTOR",
  tanggalCheckIn: formatInputDateTime(),
  kodeTenant: "PPS",
  note: "",
  nomorKendaraan: "",
  telepon: "",
  photoIn: "",
};

export default function CheckInOut() {
  const [data, setData] =
    useState<DataCheckInOut[]>(initialData);

  const [search, setSearch] = useState("");

  const [draftStartDate, setDraftStartDate] =
    useState(getFirstDateOfMonth());

  const [draftEndDate, setDraftEndDate] =
    useState(getToday());

  const [startDate, setStartDate] =
    useState(getFirstDateOfMonth());

  const [endDate, setEndDate] =
    useState(getToday());

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [form, setForm] =
    useState<FormCheckIn>(initialForm);

  const filteredData = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return data.filter((item) => {
      const checkInDate =
        item.tanggalCheckIn.slice(0, 10);

      const matchesStartDate =
        !startDate || checkInDate >= startDate;

      const matchesEndDate =
        !endDate || checkInDate <= endDate;

      const matchesKeyword =
        !keyword ||
        [
          item.noTiket,
          item.noKartu,
          item.jenisKendaraan,
          item.kodeTenant,
          item.note,
          item.nomorKendaraan,
          item.telepon,
          item.status,
        ].some((value) =>
          value.toLowerCase().includes(keyword),
        );

      return (
        matchesStartDate &&
        matchesEndDate &&
        matchesKeyword
      );
    });
  }, [data, endDate, search, startDate]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredData.length / pageSize),
  );

  const paginatedData = useMemo(() => {
    const startIndex =
      (currentPage - 1) * pageSize;

    return filteredData.slice(
      startIndex,
      startIndex + pageSize,
    );
  }, [currentPage, filteredData, pageSize]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, startDate, endDate, pageSize]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const handleApplyFilter = () => {
    if (
      draftStartDate &&
      draftEndDate &&
      draftStartDate > draftEndDate
    ) {
      window.alert(
        "Tanggal awal tidak boleh melebihi tanggal akhir.",
      );

      return;
    }

    setStartDate(draftStartDate);
    setEndDate(draftEndDate);
  };

  const handleOpenModal = () => {
    setForm({
      ...initialForm,
      tanggalCheckIn: formatInputDateTime(),
    });

    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmitCheckIn = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!form.noKartu.trim()) {
      window.alert("Nomor kartu harus diisi.");
      return;
    }

    if (!form.nomorKendaraan.trim()) {
      window.alert("Nomor kendaraan harus diisi.");
      return;
    }

    const newData: DataCheckInOut = {
      id: Date.now(),
      noTiket: generateNoTiket(
        form.jenisKendaraan,
      ),
      noKartu: form.noKartu.trim().toUpperCase(),
      jenisKendaraan: form.jenisKendaraan,
      tanggalCheckIn: form.tanggalCheckIn,
      tanggalCheckOut: null,
      kodeTenant:
        form.kodeTenant.trim().toUpperCase() ||
        "PPS",
      note: form.note.trim(),
      nomorKendaraan: form.nomorKendaraan
        .trim()
        .toUpperCase(),
      telepon: form.telepon.trim(),
      status: "CHECK IN",
      photoIn: form.photoIn.trim(),
      photoOut: "",
      durasiInap: "-",
    };

    setData((previousData) => [
      newData,
      ...previousData,
    ]);

    /*
     * Supaya data yang baru ditambah langsung terlihat,
     * filter tanggal diarahkan ke tanggal check-in.
     */
    const newDate =
      newData.tanggalCheckIn.slice(0, 10);

    setDraftStartDate(newDate);
    setDraftEndDate(newDate);
    setStartDate(newDate);
    setEndDate(newDate);

    setIsModalOpen(false);
  };

  const handleCheckOut = (id: number) => {
    const confirmed = window.confirm(
      "Proses kendaraan ini menjadi check out?",
    );

    if (!confirmed) {
      return;
    }

    const checkOutTime = formatInputDateTime();

    setData((previousData) =>
      previousData.map((item) => {
        if (item.id !== id) {
          return item;
        }

        return {
          ...item,
          tanggalCheckOut: checkOutTime,
          status: "CHECK OUT",
          durasiInap: calculateDuration(
            item.tanggalCheckIn,
            checkOutTime,
          ),
        };
      }),
    );
  };

  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Apakah data kendaraan ini akan dihapus?",
    );

    if (!confirmed) {
      return;
    }

    setData((previousData) =>
      previousData.filter((item) => item.id !== id),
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
          Manajemen › Check In & Check Out
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Data Kendaraan Check In & Check Out
        </h1>

        <section
          className="
            mt-6
            overflow-hidden
            rounded-2xl
            border
            border-[#EAECF0]
            bg-white
            shadow-[0_1px_2px_rgba(16,24,40,0.04)]
          "
        >
          {/* Header kartu */}
          <div
            className="
              flex
              flex-wrap
              items-center
              justify-between
              gap-3
              border-b
              border-[#F2F4F7]
              px-5
              py-5
            "
          >
            <h2 className="font-semibold text-[#101828]">
              Data Kendaraan Check In & Check Out
            </h2>

            <div className="flex items-center gap-2">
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

              <button
                type="button"
                onClick={handleOpenModal}
                className="
                  flex
                  items-center
                  gap-2
                  rounded-lg
                  bg-[#0EA5E9]
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-white
                  transition
                  hover:bg-[#0284C7]
                "
              >
                <Plus size={16} />
                Tambah Check In
              </button>
            </div>
          </div>

          {/* Filter tanggal */}
          <div
            className="
              flex
              flex-wrap
              items-end
              gap-4
              border-b
              border-[#F2F4F7]
              px-5
              py-4
            "
          >
            <div>
              <label className="mb-2 block text-xs font-medium text-[#667085]">
                Tanggal Awal
              </label>

              <div className="relative">
                <CalendarDays
                  size={16}
                  className="
                    pointer-events-none
                    absolute
                    left-3
                    top-1/2
                    -translate-y-1/2
                    text-[#98A2B3]
                  "
                />

                <input
                  type="date"
                  value={draftStartDate}
                  onChange={(event) =>
                    setDraftStartDate(
                      event.target.value,
                    )
                  }
                  className="
                    w-44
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
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-[#667085]">
                Tanggal Akhir
              </label>

              <div className="relative">
                <CalendarDays
                  size={16}
                  className="
                    pointer-events-none
                    absolute
                    left-3
                    top-1/2
                    -translate-y-1/2
                    text-[#98A2B3]
                  "
                />

                <input
                  type="date"
                  value={draftEndDate}
                  onChange={(event) =>
                    setDraftEndDate(
                      event.target.value,
                    )
                  }
                  className="
                    w-44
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
            </div>

            <button
              type="button"
              onClick={handleApplyFilter}
              className="
                rounded-lg
                bg-[#0EA5E9]
                px-4
                py-2
                text-sm
                font-medium
                text-white
                transition
                hover:bg-[#0284C7]
              "
            >
              Tampilkan Data
            </button>
          </div>

          {/* Jumlah data dan pencarian */}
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
                    Number(event.target.value),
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
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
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
                    setSearch(event.target.value)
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

              <p className="whitespace-nowrap text-sm text-[#98A2B3]">
                {filteredData.length} data
              </p>
            </div>
          </div>

          {/* Tabel */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[2200px]">
              <thead className="bg-[#F9FAFB]">
                <tr>
                  {[
                    "No",
                    "No Tiket",
                    "No Kartu",
                    "Jenis Kendaraan",
                    "Tanggal Check In",
                    "Tanggal Check Out",
                    "Kode Tenant",
                    "Note",
                    "No Kendaraan",
                    "Telp",
                    "Status",
                    "Photo In",
                    "Photo Out",
                    "Durasi Inap",
                    "Opsi",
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
                {paginatedData.length > 0 ? (
                  paginatedData.map((item, index) => (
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
                        {startNumber + index + 1}
                      </td>

                      <td className="whitespace-nowrap px-4 py-5 text-sm font-medium text-[#344054]">
                        {item.noTiket}
                      </td>

                      <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                        {item.noKartu}
                      </td>

                      <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                        {item.jenisKendaraan}
                      </td>

                      <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                        {formatDateTime(
                          item.tanggalCheckIn,
                        )}
                      </td>

                      <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                        {formatDateTime(
                          item.tanggalCheckOut,
                        )}
                      </td>

                      <td className="px-4 py-5 text-sm text-[#344054]">
                        {item.kodeTenant}
                      </td>

                      <td className="max-w-48 truncate px-4 py-5 text-sm text-[#344054]">
                        {item.note || "-"}
                      </td>

                      <td className="whitespace-nowrap px-4 py-5 text-sm font-medium text-[#344054]">
                        {item.nomorKendaraan}
                      </td>

                      <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                        {item.telepon || "-"}
                      </td>

                      <td className="px-4 py-5">
                        <span
                          className={`
                            inline-flex
                            whitespace-nowrap
                            rounded-full
                            px-2.5
                            py-1
                            text-xs
                            font-medium
                            ${
                              item.status ===
                              "CHECK IN"
                                ? "bg-[#ECFDF3] text-[#027A48]"
                                : "bg-[#EFF8FF] text-[#026AA2]"
                            }
                          `}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="px-4 py-5">
                        {item.photoIn ? (
                          <a
                            href={item.photoIn}
                            target="_blank"
                            rel="noreferrer"
                            className="
                              inline-flex
                              items-center
                              gap-1
                              text-sm
                              text-[#0EA5E9]
                              hover:underline
                            "
                          >
                            <Camera size={15} />
                            Lihat
                          </a>
                        ) : (
                          <span className="text-sm text-[#98A2B3]">
                            -
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-5">
                        {item.photoOut ? (
                          <a
                            href={item.photoOut}
                            target="_blank"
                            rel="noreferrer"
                            className="
                              inline-flex
                              items-center
                              gap-1
                              text-sm
                              text-[#0EA5E9]
                              hover:underline
                            "
                          >
                            <Camera size={15} />
                            Lihat
                          </a>
                        ) : (
                          <span className="text-sm text-[#98A2B3]">
                            -
                          </span>
                        )}
                      </td>

                      <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                        {item.durasiInap}
                      </td>

                      <td className="px-4 py-5">
                        <div className="flex items-center gap-3">
                          {item.status === "CHECK IN" && (
                            <button
                              type="button"
                              title="Check out"
                              onClick={() =>
                                handleCheckOut(item.id)
                              }
                              className="
                                text-[#0EA5E9]
                                transition
                                hover:text-[#0284C7]
                              "
                            >
                              <LogOut size={17} />
                            </button>
                          )}

                          <button
                            type="button"
                            title="Hapus data"
                            onClick={() =>
                              handleDelete(item.id)
                            }
                            className="
                              text-[#F04438]
                              transition
                              hover:text-[#D92D20]
                            "
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={15}
                      className="
                        px-4
                        py-16
                        text-center
                        text-sm
                        text-[#98A2B3]
                      "
                    >
                      Tidak ada data tersedia
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div
            className="
              flex
              items-center
              justify-between
              border-t
              border-[#F2F4F7]
              px-5
              py-4
            "
          >
            <p className="text-sm text-[#98A2B3]">
              Halaman {currentPage} dari {totalPages}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage(
                    (previous) => previous - 1,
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
                  currentPage === totalPages
                }
                onClick={() =>
                  setCurrentPage(
                    (previous) => previous + 1,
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

      {/* Modal tambah check-in */}
      {isModalOpen && (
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
              max-h-[90vh]
              w-full
              max-w-2xl
              overflow-y-auto
              rounded-2xl
              bg-white
              shadow-xl
            "
          >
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
                  Tambah Check In
                </h2>

                <p className="mt-1 text-sm text-[#98A2B3]">
                  Masukkan data kendaraan yang masuk.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                className="
                  rounded-lg
                  p-2
                  text-[#667085]
                  transition
                  hover:bg-[#F2F4F7]
                "
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmitCheckIn}>
              <div className="grid grid-cols-2 gap-5 px-6 py-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    No Kartu
                  </label>

                  <input
                    type="text"
                    value={form.noKartu}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        noKartu: event.target.value,
                      }))
                    }
                    placeholder="Contoh: KRT001"
                    className="
                      w-full
                      rounded-lg
                      border
                      border-[#D0D5DD]
                      px-3
                      py-2.5
                      text-sm
                      outline-none
                      focus:border-[#0EA5E9]
                      focus:ring-2
                      focus:ring-[#0EA5E9]/10
                    "
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Jenis Kendaraan
                  </label>

                  <select
                    value={form.jenisKendaraan}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        jenisKendaraan:
                          event.target
                            .value as JenisKendaraan,
                      }))
                    }
                    className="
                      w-full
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
                    <option value="MOTOR">MOTOR</option>
                    <option value="MOBIL">MOBIL</option>
                    <option value="VALET">VALET</option>
                    <option value="MOTOR INAP">
                      MOTOR INAP
                    </option>
                    <option value="MOBIL INAP">
                      MOBIL INAP
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Tanggal Check In
                  </label>

                  <input
                    type="datetime-local"
                    value={form.tanggalCheckIn}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        tanggalCheckIn:
                          event.target.value,
                      }))
                    }
                    className="
                      w-full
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
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Kode Tenant
                  </label>

                  <input
                    type="text"
                    value={form.kodeTenant}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        kodeTenant:
                          event.target.value,
                      }))
                    }
                    placeholder="PPS"
                    className="
                      w-full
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
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Nomor Kendaraan
                  </label>

                  <input
                    type="text"
                    value={form.nomorKendaraan}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        nomorKendaraan:
                          event.target.value,
                      }))
                    }
                    placeholder="B 1234 ABC"
                    className="
                      w-full
                      rounded-lg
                      border
                      border-[#D0D5DD]
                      px-3
                      py-2.5
                      text-sm
                      uppercase
                      outline-none
                      focus:border-[#0EA5E9]
                    "
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Nomor Telepon
                  </label>

                  <input
                    type="text"
                    value={form.telepon}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        telepon: event.target.value,
                      }))
                    }
                    placeholder="08xxxxxxxxxx"
                    className="
                      w-full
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

                <div className="col-span-2">
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    URL Foto Masuk
                  </label>

                  <input
                    type="url"
                    value={form.photoIn}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        photoIn: event.target.value,
                      }))
                    }
                    placeholder="https://..."
                    className="
                      w-full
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

                <div className="col-span-2">
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Catatan
                  </label>

                  <textarea
                    rows={3}
                    value={form.note}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        note: event.target.value,
                      }))
                    }
                    placeholder="Catatan tambahan..."
                    className="
                      w-full
                      resize-none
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
              </div>

              <div
                className="
                  flex
                  justify-end
                  gap-3
                  border-t
                  border-[#EAECF0]
                  px-6
                  py-4
                "
              >
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="
                    rounded-lg
                    border
                    border-[#D0D5DD]
                    px-4
                    py-2.5
                    text-sm
                    font-medium
                    text-[#344054]
                    hover:bg-[#F9FAFB]
                  "
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="
                    rounded-lg
                    bg-[#0EA5E9]
                    px-4
                    py-2.5
                    text-sm
                    font-medium
                    text-white
                    hover:bg-[#0284C7]
                  "
                >
                  Simpan Check In
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}