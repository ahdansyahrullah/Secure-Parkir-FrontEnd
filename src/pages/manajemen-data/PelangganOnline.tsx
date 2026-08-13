import {
  type FormEvent,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Pencil,
  Printer,
  Search,
  Trash2,
  X,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

type JenisKelamin = "L" | "P";

type PelangganOnlineData = {
  id: number;
  idPelanggan: string;
  nama: string;
  jenisKelamin: JenisKelamin;
  alamat: string;
  email: string;
  telepon: string;
  username: string;
  password: string;
  nomorPolisi: string;
};

type PelangganOnlineForm = {
  nama: string;
  jenisKelamin: JenisKelamin;
  alamat: string;
  email: string;
  telepon: string;
  username: string;
  password: string;
  nomorPolisi: string;
};

/*
 * Data dibuat kosong agar sesuai tampilan referensi.
 * Nantinya data pelanggan online diambil dari API/backend.
 */
const initialData: PelangganOnlineData[] = [];

const initialForm: PelangganOnlineForm = {
  nama: "",
  jenisKelamin: "L",
  alamat: "",
  email: "",
  telepon: "",
  username: "",
  password: "",
  nomorPolisi: "",
};

const getNamaJenisKelamin = (
  jenisKelamin: JenisKelamin,
): string => {
  return jenisKelamin === "L"
    ? "Laki-laki"
    : "Perempuan";
};

export default function DataPelangganOnline() {
  const [data, setData] =
    useState<PelangganOnlineData[]>(initialData);

  const [search, setSearch] = useState("");

  const [pageSize, setPageSize] =
    useState(10);

  const [currentPage, setCurrentPage] =
    useState(1);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [editingData, setEditingData] =
    useState<PelangganOnlineData | null>(null);

  const [form, setForm] =
    useState<PelangganOnlineForm>(initialForm);

  const [showPassword, setShowPassword] =
    useState(false);

  const filteredData = useMemo(() => {
    const keyword = search
      .trim()
      .toLowerCase();

    if (!keyword) {
      return data;
    }

    return data.filter((item) =>
      [
        item.idPelanggan,
        item.nama,
        item.jenisKelamin,
        getNamaJenisKelamin(
          item.jenisKelamin,
        ),
        item.alamat,
        item.email,
        item.telepon,
        item.username,
        item.nomorPolisi,
      ].some((value) =>
        String(value)
          .toLowerCase()
          .includes(keyword),
      ),
    );
  }, [data, search]);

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
  }, [search, pageSize]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const handleOpenEditModal = (
    item: PelangganOnlineData,
  ) => {
    setEditingData(item);

    setForm({
      nama: item.nama,
      jenisKelamin: item.jenisKelamin,
      alamat: item.alamat,
      email: item.email,
      telepon: item.telepon,
      username: item.username,

      /*
       * Kosong berarti password lama tetap digunakan.
       */
      password: "",

      nomorPolisi: item.nomorPolisi,
    });

    setShowPassword(false);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingData(null);
    setForm(initialForm);
    setShowPassword(false);
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!editingData) {
      return;
    }

    const nama = form.nama.trim();

    const alamat = form.alamat.trim();

    const email = form.email
      .trim()
      .toLowerCase();

    const telepon = form.telepon
      .trim()
      .replace(/\s+/g, "");

    const username = form.username
      .trim()
      .toLowerCase();

    const password = form.password.trim();

    const nomorPolisi = form.nomorPolisi
      .trim()
      .replace(/\s+/g, " ")
      .toUpperCase();

    if (!nama) {
      window.alert(
        "Nama pelanggan harus diisi.",
      );

      return;
    }

    if (!alamat) {
      window.alert(
        "Alamat pelanggan harus diisi.",
      );

      return;
    }

    if (!email) {
      window.alert(
        "Email pelanggan harus diisi.",
      );

      return;
    }

    if (!telepon) {
      window.alert(
        "Nomor telepon harus diisi.",
      );

      return;
    }

    if (!username) {
      window.alert(
        "Username harus diisi.",
      );

      return;
    }

    if (!nomorPolisi) {
      window.alert(
        "Nomor polisi harus diisi.",
      );

      return;
    }

    if (
      password &&
      password.length < 6
    ) {
      window.alert(
        "Password baru minimal terdiri dari 6 karakter.",
      );

      return;
    }

    const emailSudahDigunakan = data.some(
      (item) =>
        item.email.toLowerCase() === email &&
        item.id !== editingData.id,
    );

    if (emailSudahDigunakan) {
      window.alert(
        "Email tersebut sudah digunakan pelanggan lain.",
      );

      return;
    }

    const usernameSudahDigunakan =
      data.some(
        (item) =>
          item.username.toLowerCase() ===
            username &&
          item.id !== editingData.id,
      );

    if (usernameSudahDigunakan) {
      window.alert(
        "Username tersebut sudah digunakan.",
      );

      return;
    }

    const nomorPolisiSudahDigunakan =
      data.some(
        (item) =>
          item.nomorPolisi
            .replace(/\s+/g, "")
            .toUpperCase() ===
            nomorPolisi
              .replace(/\s+/g, "")
              .toUpperCase() &&
          item.id !== editingData.id,
      );

    if (nomorPolisiSudahDigunakan) {
      window.alert(
        "Nomor polisi tersebut sudah terdaftar.",
      );

      return;
    }

    setData((previousData) =>
      previousData.map((item) =>
        item.id === editingData.id
          ? {
              ...item,
              nama,
              jenisKelamin:
                form.jenisKelamin,
              alamat,
              email,
              telepon,
              username,

              /*
               * Password lama dipertahankan
               * ketika kolom password dikosongkan.
               */
              password:
                password || item.password,

              nomorPolisi,
            }
          : item,
      ),
    );

    handleCloseModal();
  };

  const handleDelete = (
    id: number,
  ) => {
    const selectedData = data.find(
      (item) => item.id === id,
    );

    const confirmed = window.confirm(
      `Hapus pelanggan "${
        selectedData?.nama ?? ""
      }"?`,
    );

    if (!confirmed) {
      return;
    }

    setData((previousData) =>
      previousData.filter(
        (item) => item.id !== id,
      ),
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
          Manajemen › Data Pelanggan Online
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Data Pelanggan Online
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
          {/* Header */}
          <div
            className="
              flex
              items-center
              justify-between
              border-b
              border-[#F2F4F7]
              px-5
              py-5
            "
          >
            <h2 className="font-semibold text-[#101828]">
              Data Pelanggan Online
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

              <p className="whitespace-nowrap text-sm text-[#98A2B3]">
                {filteredData.length} data
              </p>
            </div>
          </div>

          {/* Tabel */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1600px]">
              <thead className="bg-[#F9FAFB]">
                <tr>
                  {[
                    "No",
                    "ID",
                    "Nama",
                    "JK",
                    "Alamat",
                    "Email",
                    "Telp",
                    "Username",
                    "Password",
                    "No Polisi",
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
                          heading === "Opsi"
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
                          last:border-b-0
                          hover:bg-[#F9FAFB]
                        "
                      >
                        <td className="px-4 py-5 text-sm text-[#98A2B3]">
                          {startNumber +
                            index +
                            1}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm font-medium text-[#344054]">
                          {item.idPelanggan}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.nama}
                        </td>

                        <td className="px-4 py-5 text-sm text-[#344054]">
                          {item.jenisKelamin}
                        </td>

                        <td className="min-w-52 px-4 py-5 text-sm text-[#344054]">
                          {item.alamat}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.email}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm text-[#344054]">
                          {item.telepon}
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm font-medium text-[#344054]">
                          {item.username}
                        </td>

                        <td className="px-4 py-5 font-mono text-sm text-[#667085]">
                          ••••••••
                        </td>

                        <td className="whitespace-nowrap px-4 py-5 text-sm font-medium text-[#344054]">
                          {item.nomorPolisi}
                        </td>

                        <td className="px-4 py-5">
                          <div className="flex items-center justify-center gap-4">
                            <button
                              type="button"
                              title="Edit pelanggan"
                              onClick={() =>
                                handleOpenEditModal(
                                  item,
                                )
                              }
                              className="
                                text-[#0EA5E9]
                                transition
                                hover:text-[#0284C7]
                              "
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              type="button"
                              title="Hapus pelanggan"
                              onClick={() =>
                                handleDelete(
                                  item.id,
                                )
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
                    ),
                  )
                ) : (
                  <tr>
                    <td
                      colSpan={11}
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
              Halaman {currentPage} dari{" "}
              {totalPages}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage === 1}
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
                  currentPage === totalPages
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

      {/* Modal edit */}
      {isModalOpen && editingData && (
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
              max-w-3xl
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
                  Edit Pelanggan Online
                </h2>

                <p className="mt-1 text-sm text-[#98A2B3]">
                  ID pelanggan:{" "}
                  {editingData.idPelanggan}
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

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-5 px-6 py-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Nama
                  </label>

                  <input
                    type="text"
                    value={form.nama}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        nama: event.target.value,
                      }))
                    }
                    required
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
                    Jenis Kelamin
                  </label>

                  <select
                    value={form.jenisKelamin}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        jenisKelamin:
                          event.target
                            .value as JenisKelamin,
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
                    <option value="L">
                      Laki-laki
                    </option>

                    <option value="P">
                      Perempuan
                    </option>
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Alamat
                  </label>

                  <textarea
                    rows={3}
                    value={form.alamat}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        alamat:
                          event.target.value,
                      }))
                    }
                    required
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
                      focus:ring-2
                      focus:ring-[#0EA5E9]/10
                    "
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Email
                  </label>

                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        email:
                          event.target.value,
                      }))
                    }
                    required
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
                    Nomor Telepon
                  </label>

                  <input
                    type="tel"
                    value={form.telepon}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        telepon:
                          event.target.value,
                      }))
                    }
                    required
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
                    Username
                  </label>

                  <input
                    type="text"
                    value={form.username}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        username:
                          event.target.value,
                      }))
                    }
                    required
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
                    Nomor Polisi
                  </label>

                  <input
                    type="text"
                    value={form.nomorPolisi}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        nomorPolisi:
                          event.target.value,
                      }))
                    }
                    placeholder="B 1234 ABC"
                    required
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
                      focus:ring-2
                      focus:ring-[#0EA5E9]/10
                    "
                  />
                </div>

                <div className="col-span-2">
                  <label className="mb-2 block text-sm font-medium text-[#344054]">
                    Password Baru
                  </label>

                  <div className="relative">
                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      value={form.password}
                      onChange={(event) =>
                        setForm((previous) => ({
                          ...previous,
                          password:
                            event.target.value,
                        }))
                      }
                      placeholder="Kosongkan jika tidak diubah"
                      className="
                        w-full
                        rounded-lg
                        border
                        border-[#D0D5DD]
                        py-2.5
                        pl-3
                        pr-11
                        text-sm
                        outline-none
                        focus:border-[#0EA5E9]
                        focus:ring-2
                        focus:ring-[#0EA5E9]/10
                      "
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(
                          (previous) =>
                            !previous,
                        )
                      }
                      className="
                        absolute
                        right-3
                        top-1/2
                        -translate-y-1/2
                        text-[#98A2B3]
                        hover:text-[#344054]
                      "
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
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
                    transition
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
                    transition
                    hover:bg-[#0284C7]
                  "
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}