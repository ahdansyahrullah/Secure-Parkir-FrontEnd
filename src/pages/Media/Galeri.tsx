import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Image as ImageIcon,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";


/* =====================================================
   TYPES
===================================================== */

type AlbumPhoto = {
  id: number;
  name: string;
  url: string;
};


type AlbumData = {
  id: number;
  judul: string;
  keterangan: string;
  aktif: boolean;
  tanggalBuat: string;
  photos: AlbumPhoto[];
};


type AlbumForm = {
  judul: string;
  keterangan: string;
  aktif: boolean;
};


/* =====================================================
   DUMMY DATA
===================================================== */

const initialData: AlbumData[] = [
  {
    id: 1,
    judul: "Entrance",
    keterangan: "Pintu masuk",
    aktif: true,
    tanggalBuat: "2021-10-14",

    photos: [
      {
        id: 1,
        name: "Entrance Gate",
        url: "",
      },
      {
        id: 2,
        name: "Entrance Area",
        url: "",
      },
    ],
  },

  {
    id: 2,
    judul: "Building",
    keterangan: "Tampak luar",
    aktif: true,
    tanggalBuat: "2021-10-14",

    photos: [
      {
        id: 1,
        name: "Building Front",
        url: "",
      },
    ],
  },
];


/* =====================================================
   HELPER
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
      month: "2-digit",
      year: "numeric",
    },
  );
};


const getToday = (): string => {
  const now = new Date();

  const year =
    now.getFullYear();

  const month =
    String(
      now.getMonth() + 1,
    ).padStart(2, "0");

  const day =
    String(
      now.getDate(),
    ).padStart(2, "0");


  return `${year}-${month}-${day}`;
};


/* =====================================================
   COMPONENT
===================================================== */

export default function Galeri() {
  const [
    data,
    setData,
  ] =
    useState<AlbumData[]>(
      initialData,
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


  /* =========================
     ALBUM MODAL
  ========================= */

  const [
    isAlbumModalOpen,
    setIsAlbumModalOpen,
  ] = useState(false);


  const [
    editingAlbum,
    setEditingAlbum,
  ] =
    useState<AlbumData | null>(
      null,
    );


  const [
    form,
    setForm,
  ] = useState<AlbumForm>({
    judul: "",
    keterangan: "",
    aktif: true,
  });


  /* =========================
     PHOTO MODAL
  ========================= */

  const [
    selectedAlbum,
    setSelectedAlbum,
  ] =
    useState<AlbumData | null>(
      null,
    );


  /* =====================================================
     FILTER
  ===================================================== */

  const filteredData =
    useMemo(() => {
      const keyword =
        search
          .trim()
          .toLowerCase();


      if (!keyword) {
        return data;
      }


      return data.filter(
        (item) =>
          item.judul
            .toLowerCase()
            .includes(
              keyword,
            ) ||
          item.keterangan
            .toLowerCase()
            .includes(
              keyword,
            ) ||
          (
            item.aktif
              ? "aktif ya"
              : "tidak aktif"
          ).includes(
            keyword,
          ),
      );
    }, [
      data,
      search,
    ]);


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
        start +
          pageSize,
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


  const startNumber =
    (currentPage - 1) *
    pageSize;


  /* =====================================================
     ADD ALBUM
  ===================================================== */

  const handleAddAlbum = () => {
    setEditingAlbum(
      null,
    );


    setForm({
      judul: "",
      keterangan: "",
      aktif: true,
    });


    setIsAlbumModalOpen(
      true,
    );
  };


  /* =====================================================
     EDIT ALBUM
  ===================================================== */

  const handleEditAlbum = (
    album: AlbumData,
  ) => {
    setEditingAlbum(
      album,
    );


    setForm({
      judul:
        album.judul,

      keterangan:
        album.keterangan,

      aktif:
        album.aktif,
    });


    setIsAlbumModalOpen(
      true,
    );
  };


  /* =====================================================
     SAVE ALBUM
  ===================================================== */

  const handleSaveAlbum = () => {
    if (
      !form.judul.trim()
    ) {
      window.alert(
        "Judul album wajib diisi.",
      );

      return;
    }


    if (editingAlbum) {
      setData(
        (previous) =>
          previous.map(
            (item) =>
              item.id ===
              editingAlbum.id
                ? {
                    ...item,

                    judul:
                      form.judul,

                    keterangan:
                      form.keterangan,

                    aktif:
                      form.aktif,
                  }
                : item,
          ),
      );
    } else {
      const newId =
        data.length > 0
          ? Math.max(
              ...data.map(
                (item) =>
                  item.id,
              ),
            ) + 1
          : 1;


      setData(
        (previous) => [
          ...previous,

          {
            id: newId,

            judul:
              form.judul,

            keterangan:
              form.keterangan,

            aktif:
              form.aktif,

            tanggalBuat:
              getToday(),

            photos: [],
          },
        ],
      );
    }


    setIsAlbumModalOpen(
      false,
    );
  };


  /* =====================================================
     DELETE ALBUM
  ===================================================== */

  const handleDeleteAlbum = (
    album: AlbumData,
  ) => {
    const confirmDelete =
      window.confirm(
        `Hapus album "${album.judul}"?`,
      );


    if (!confirmDelete) {
      return;
    }


    setData(
      (previous) =>
        previous.filter(
          (item) =>
            item.id !==
            album.id,
        ),
    );
  };


  /* =====================================================
     OPEN PHOTOS
  ===================================================== */

  const handleViewPhotos = (
    album: AlbumData,
  ) => {
    setSelectedAlbum(
      album,
    );
  };


  /* =====================================================
     UPLOAD PHOTO
  ===================================================== */

  const handleUploadPhoto = (
    event:
      React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (
      !selectedAlbum ||
      !event.target.files
    ) {
      return;
    }


    const files =
      Array.from(
        event.target.files,
      );


    const newPhotos: AlbumPhoto[] =
      files.map(
        (
          file,
          index,
        ) => ({
          id:
            Date.now() +
            index,

          name:
            file.name,

          url:
            URL.createObjectURL(
              file,
            ),
        }),
      );


    setData(
      (previous) =>
        previous.map(
          (album) =>
            album.id ===
            selectedAlbum.id
              ? {
                  ...album,

                  photos: [
                    ...album.photos,
                    ...newPhotos,
                  ],
                }
              : album,
        ),
    );


    setSelectedAlbum(
      (previous) =>
        previous
          ? {
              ...previous,

              photos: [
                ...previous.photos,
                ...newPhotos,
              ],
            }
          : null,
    );


    event.target.value =
      "";
  };


  /* =====================================================
     DELETE PHOTO
  ===================================================== */

  const handleDeletePhoto = (
    photoId: number,
  ) => {
    if (!selectedAlbum) {
      return;
    }


    const newPhotos =
      selectedAlbum.photos.filter(
        (photo) =>
          photo.id !==
          photoId,
      );


    setSelectedAlbum({
      ...selectedAlbum,

      photos:
        newPhotos,
    });


    setData(
      (previous) =>
        previous.map(
          (album) =>
            album.id ===
            selectedAlbum.id
              ? {
                  ...album,

                  photos:
                    newPhotos,
                }
              : album,
        ),
    );
  };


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
          Media › Galeri
        </p>


        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Album Galeri
        </h1>



        {/* =================================================
            TABLE CARD
        ================================================= */}

        <section
          className="
            mt-6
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
                Data Album Galeri
              </h2>


              <p className="mt-1 text-xs text-[#98A2B3]">
                Kelola album dan foto galeri
              </p>

            </div>


            <button
              type="button"
              onClick={
                handleAddAlbum
              }
              className="
                flex
                items-center
                gap-2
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

              <Plus
                size={17}
              />

              Tambah Album

            </button>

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
                  placeholder="Cari album..."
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



          {/* =================================================
              TABLE
          ================================================= */}

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1000px]">

              <thead className="bg-[#F9FAFB]">

                <tr>

                  <th className="w-16 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    No
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Thumbnail
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Judul Album
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Ket. Album
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Aktif
                  </th>


                  <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                    Tanggal Buat
                  </th>


                  <th className="px-4 py-4 text-right text-xs font-medium text-[#667085]">
                    Opsi
                  </th>

                </tr>

              </thead>



              <tbody>

                {paginatedData.length >
                0 ? (

                  paginatedData.map(
                    (
                      album,
                      index,
                    ) => {

                      const thumbnail =
                        album.photos.find(
                          (photo) =>
                            photo.url,
                        );


                      return (

                        <tr
                          key={
                            album.id
                          }
                          className="
                            border-b
                            border-[#F2F4F7]
                            transition
                            hover:bg-[#F9FAFB]
                          "
                        >

                          {/* NO */}

                          <td className="px-4 py-4 text-sm text-[#98A2B3]">
                            {startNumber +
                              index +
                              1}
                          </td>


                          {/* THUMBNAIL */}

                          <td className="px-4 py-3">

                            {thumbnail ? (

                              <img
                                src={
                                  thumbnail.url
                                }
                                alt={
                                  album.judul
                                }
                                className="
                                  h-12
                                  w-16
                                  rounded-lg
                                  border
                                  border-[#EAECF0]
                                  object-cover
                                "
                              />

                            ) : (

                              <div
                                className="
                                  flex
                                  h-12
                                  w-16
                                  items-center
                                  justify-center
                                  rounded-lg
                                  bg-[#F2F4F7]
                                  text-[#98A2B3]
                                "
                              >
                                <ImageIcon
                                  size={20}
                                />
                              </div>

                            )}

                          </td>


                          {/* JUDUL */}

                          <td className="px-4 py-4">

                            <p className="text-sm font-medium text-[#101828]">
                              {
                                album.judul
                              }
                            </p>


                            <p className="mt-1 text-xs text-[#98A2B3]">
                              {
                                album.photos.length
                              }{" "}
                              foto
                            </p>

                          </td>


                          {/* KETERANGAN */}

                          <td className="px-4 py-4 text-sm text-[#667085]">
                            {
                              album.keterangan ||
                              "-"
                            }
                          </td>


                          {/* STATUS */}

                          <td className="px-4 py-4">

                            <span
                              className={
                                album.aktif
                                  ? `
                                    inline-flex
                                    rounded-full
                                    bg-[#ECFDF3]
                                    px-2.5
                                    py-1
                                    text-xs
                                    font-medium
                                    text-[#027A48]
                                  `
                                  : `
                                    inline-flex
                                    rounded-full
                                    bg-[#F2F4F7]
                                    px-2.5
                                    py-1
                                    text-xs
                                    font-medium
                                    text-[#667085]
                                  `
                              }
                            >

                              {album.aktif
                                ? "Ya"
                                : "Tidak"}

                            </span>

                          </td>


                          {/* TANGGAL */}

                          <td className="whitespace-nowrap px-4 py-4 text-sm text-[#667085]">
                            {formatTanggal(
                              album.tanggalBuat,
                            )}
                          </td>


                          {/* ACTION */}

                          <td className="px-4 py-4">

                            <div className="flex items-center justify-end gap-2">

                              {/* VIEW */}

                              <button
                                type="button"
                                onClick={() =>
                                  handleViewPhotos(
                                    album,
                                  )
                                }
                                className="
                                  flex
                                  items-center
                                  gap-1.5
                                  rounded-lg
                                  bg-[#EFF8FF]
                                  px-3
                                  py-1.5
                                  text-xs
                                  font-medium
                                  text-[#026AA2]
                                  transition
                                  hover:bg-[#DFF2FE]
                                "
                              >
                                <Eye
                                  size={14}
                                />

                                Lihat Foto
                              </button>


                              {/* EDIT */}

                              <button
                                type="button"
                                onClick={() =>
                                  handleEditAlbum(
                                    album,
                                  )
                                }
                                title="Edit album"
                                className="
                                  flex
                                  h-8
                                  w-8
                                  items-center
                                  justify-center
                                  rounded-lg
                                  text-[#0EA5E9]
                                  transition
                                  hover:bg-[#EFF8FF]
                                "
                              >
                                <Pencil
                                  size={16}
                                />
                              </button>


                              {/* DELETE */}

                              <button
                                type="button"
                                onClick={() =>
                                  handleDeleteAlbum(
                                    album,
                                  )
                                }
                                title="Hapus album"
                                className="
                                  flex
                                  h-8
                                  w-8
                                  items-center
                                  justify-center
                                  rounded-lg
                                  text-[#F04438]
                                  transition
                                  hover:bg-[#FEF3F2]
                                "
                              >
                                <Trash2
                                  size={16}
                                />
                              </button>

                            </div>

                          </td>

                        </tr>

                      );

                    },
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
                      Tidak ada album galeri.
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>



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



      {/* =====================================================
          ADD / EDIT ALBUM MODAL
      ===================================================== */}

      {isAlbumModalOpen && (

        <div
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-black/30
            p-5
          "
        >

          <div
            className="
              w-full
              max-w-lg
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

                  {editingAlbum
                    ? "Edit Album"
                    : "Tambah Album"}

                </h2>


                <p className="mt-1 text-xs text-[#98A2B3]">
                  Lengkapi informasi album galeri.
                </p>

              </div>


              <button
                type="button"
                onClick={() =>
                  setIsAlbumModalOpen(
                    false,
                  )
                }
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-lg
                  text-[#667085]
                  hover:bg-[#F2F4F7]
                "
              >
                <X
                  size={19}
                />
              </button>

            </div>



            {/* FORM */}

            <div className="space-y-5 p-6">

              {/* JUDUL */}

              <div>

                <label className="mb-2 block text-sm font-medium text-[#344054]">
                  Judul Album
                </label>


                <input
                  type="text"
                  value={
                    form.judul
                  }
                  onChange={(
                    event,
                  ) =>
                    setForm(
                      (
                        previous,
                      ) => ({
                        ...previous,

                        judul:
                          event
                            .target
                            .value,
                      }),
                    )
                  }
                  placeholder="Masukkan judul album"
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


              {/* KETERANGAN */}

              <div>

                <label className="mb-2 block text-sm font-medium text-[#344054]">
                  Keterangan Album
                </label>


                <textarea
                  value={
                    form.keterangan
                  }
                  onChange={(
                    event,
                  ) =>
                    setForm(
                      (
                        previous,
                      ) => ({
                        ...previous,

                        keterangan:
                          event
                            .target
                            .value,
                      }),
                    )
                  }
                  rows={4}
                  placeholder="Masukkan keterangan album"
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


              {/* STATUS */}

              <div>

                <label className="mb-2 block text-sm font-medium text-[#344054]">
                  Status Album
                </label>


                <div className="flex gap-3">

                  <button
                    type="button"
                    onClick={() =>
                      setForm(
                        (
                          previous,
                        ) => ({
                          ...previous,
                          aktif: true,
                        }),
                      )
                    }
                    className={`
                      rounded-lg
                      border
                      px-4
                      py-2
                      text-sm
                      font-medium
                      ${
                        form.aktif
                          ? "border-[#12B76A] bg-[#ECFDF3] text-[#027A48]"
                          : "border-[#D0D5DD] text-[#667085]"
                      }
                    `}
                  >
                    Aktif
                  </button>


                  <button
                    type="button"
                    onClick={() =>
                      setForm(
                        (
                          previous,
                        ) => ({
                          ...previous,
                          aktif: false,
                        }),
                      )
                    }
                    className={`
                      rounded-lg
                      border
                      px-4
                      py-2
                      text-sm
                      font-medium
                      ${
                        !form.aktif
                          ? "border-[#667085] bg-[#F2F4F7] text-[#344054]"
                          : "border-[#D0D5DD] text-[#667085]"
                      }
                    `}
                  >
                    Tidak Aktif
                  </button>

                </div>

              </div>

            </div>



            {/* FOOTER */}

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
                onClick={() =>
                  setIsAlbumModalOpen(
                    false,
                  )
                }
                className="
                  rounded-lg
                  border
                  border-[#D0D5DD]
                  px-4
                  py-2.5
                  text-sm
                  font-medium
                  text-[#344054]
                "
              >
                Batal
              </button>


              <button
                type="button"
                onClick={
                  handleSaveAlbum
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
                {editingAlbum
                  ? "Simpan Perubahan"
                  : "Tambah Album"}
              </button>

            </div>

          </div>

        </div>

      )}



      {/* =====================================================
          PHOTO MODAL
      ===================================================== */}

      {selectedAlbum && (

        <div
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-black/30
            p-5
          "
        >

          <div
            className="
              max-h-[85vh]
              w-full
              max-w-4xl
              overflow-hidden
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
                  {
                    selectedAlbum.judul
                  }
                </h2>


                <p className="mt-1 text-xs text-[#98A2B3]">
                  {
                    selectedAlbum.photos
                      .length
                  }{" "}
                  foto dalam album
                </p>

              </div>


              <div className="flex items-center gap-2">

                <label
                  className="
                    flex
                    cursor-pointer
                    items-center
                    gap-2
                    rounded-lg
                    bg-[#0EA5E9]
                    px-4
                    py-2
                    text-sm
                    font-medium
                    text-white
                    hover:bg-[#0284C7]
                  "
                >
                  <Upload
                    size={16}
                  />

                  Tambah Foto


                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={
                      handleUploadPhoto
                    }
                    className="hidden"
                  />

                </label>


                <button
                  type="button"
                  onClick={() =>
                    setSelectedAlbum(
                      null,
                    )
                  }
                  className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-lg
                    text-[#667085]
                    hover:bg-[#F2F4F7]
                  "
                >
                  <X
                    size={19}
                  />
                </button>

              </div>

            </div>



            {/* PHOTOS */}

            <div className="max-h-[65vh] overflow-y-auto p-6">

              {selectedAlbum.photos
                .length > 0 ? (

                <div
                  className="
                    grid
                    grid-cols-3
                    gap-4
                  "
                >

                  {selectedAlbum.photos.map(
                    (
                      photo,
                    ) => (

                      <div
                        key={
                          photo.id
                        }
                        className="
                          group
                          relative
                          overflow-hidden
                          rounded-xl
                          border
                          border-[#EAECF0]
                          bg-[#F9FAFB]
                        "
                      >

                        {photo.url ? (

                          <img
                            src={
                              photo.url
                            }
                            alt={
                              photo.name
                            }
                            className="
                              h-44
                              w-full
                              object-cover
                            "
                          />

                        ) : (

                          <div
                            className="
                              flex
                              h-44
                              items-center
                              justify-center
                              bg-[#F2F4F7]
                              text-[#98A2B3]
                            "
                          >
                            <ImageIcon
                              size={32}
                            />
                          </div>

                        )}


                        <div className="p-3">

                          <p
                            className="
                              truncate
                              text-sm
                              font-medium
                              text-[#344054]
                            "
                          >
                            {
                              photo.name
                            }
                          </p>

                        </div>


                        <button
                          type="button"
                          onClick={() =>
                            handleDeletePhoto(
                              photo.id,
                            )
                          }
                          className="
                            absolute
                            right-2
                            top-2
                            flex
                            h-8
                            w-8
                            items-center
                            justify-center
                            rounded-lg
                            bg-white
                            text-[#F04438]
                            opacity-0
                            shadow
                            transition
                            group-hover:opacity-100
                          "
                        >
                          <Trash2
                            size={15}
                          />
                        </button>

                      </div>

                    ),
                  )}

                </div>

              ) : (

                <div
                  className="
                    flex
                    min-h-[300px]
                    flex-col
                    items-center
                    justify-center
                    text-center
                  "
                >

                  <div
                    className="
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center
                      rounded-2xl
                      bg-[#EFF8FF]
                      text-[#0EA5E9]
                    "
                  >
                    <ImageIcon
                      size={27}
                    />
                  </div>


                  <h3 className="mt-4 font-semibold text-[#101828]">
                    Belum ada foto
                  </h3>


                  <p className="mt-1 text-sm text-[#98A2B3]">
                    Tambahkan foto ke album ini.
                  </p>

                </div>

              )}

            </div>

          </div>

        </div>

      )}

    </div>
  );
}