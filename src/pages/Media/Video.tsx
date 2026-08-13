import {
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Pencil,
  Play,
  Plus,
  Search,
  Trash2,
  Upload,
  Video as VideoIcon,
  X,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";


/* =====================================================
   TYPES
===================================================== */

type VideoItem = {
  id: number;
  judul: string;
  url: string;
};


type PlaylistData = {
  id: number;
  judul: string;
  aktif: boolean;
  tanggalBuat: string;
  thumbnail: string;
  videos: VideoItem[];
};


type PlaylistForm = {
  judul: string;
  aktif: boolean;
  thumbnail: string;
};


type VideoForm = {
  judul: string;
  url: string;
};


/* =====================================================
   DUMMY DATA

   Dibuat kosong agar sama dengan screenshot desain baru.
   Coba klik "Tambah Playlist" untuk tes CRUD.
===================================================== */

const initialData: PlaylistData[] = [];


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

export default function Video() {
  const [
    data,
    setData,
  ] =
    useState<PlaylistData[]>(
      initialData,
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
     PLAYLIST MODAL
  ===================================================== */

  const [
    isPlaylistModalOpen,
    setIsPlaylistModalOpen,
  ] = useState(false);


  const [
    editingPlaylist,
    setEditingPlaylist,
  ] =
    useState<PlaylistData | null>(
      null,
    );


  const [
    playlistForm,
    setPlaylistForm,
  ] =
    useState<PlaylistForm>({
      judul: "",
      aktif: true,
      thumbnail: "",
    });


  /* =====================================================
     VIDEO DETAIL MODAL
  ===================================================== */

  const [
    selectedPlaylistId,
    setSelectedPlaylistId,
  ] =
    useState<number | null>(
      null,
    );


  const [
    videoForm,
    setVideoForm,
  ] =
    useState<VideoForm>({
      judul: "",
      url: "",
    });


  const selectedPlaylist =
    useMemo(() => {
      if (
        selectedPlaylistId ===
        null
      ) {
        return null;
      }

      return (
        data.find(
          (item) =>
            item.id ===
            selectedPlaylistId,
        ) ?? null
      );
    }, [
      data,
      selectedPlaylistId,
    ]);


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


  const startNumber =
    (currentPage - 1) *
    pageSize;


  /* =====================================================
     TAMBAH PLAYLIST
  ===================================================== */

  const handleAddPlaylist =
    () => {
      setEditingPlaylist(
        null,
      );


      setPlaylistForm({
        judul: "",
        aktif: true,
        thumbnail: "",
      });


      setIsPlaylistModalOpen(
        true,
      );
    };


  /* =====================================================
     EDIT PLAYLIST
  ===================================================== */

  const handleEditPlaylist = (
    playlist: PlaylistData,
  ) => {
    setEditingPlaylist(
      playlist,
    );


    setPlaylistForm({
      judul:
        playlist.judul,

      aktif:
        playlist.aktif,

      thumbnail:
        playlist.thumbnail,
    });


    setIsPlaylistModalOpen(
      true,
    );
  };


  /* =====================================================
     UPLOAD THUMBNAIL
  ===================================================== */

  const handleThumbnailUpload = (
    event:
      ChangeEvent<HTMLInputElement>,
  ) => {
    const file =
      event.target.files?.[0];


    if (!file) {
      return;
    }


    const url =
      URL.createObjectURL(
        file,
      );


    setPlaylistForm(
      (previous) => ({
        ...previous,
        thumbnail: url,
      }),
    );


    event.target.value =
      "";
  };


  /* =====================================================
     SAVE PLAYLIST
  ===================================================== */

  const handleSavePlaylist =
    () => {
      if (
        !playlistForm.judul.trim()
      ) {
        window.alert(
          "Judul playlist wajib diisi.",
        );

        return;
      }


      if (editingPlaylist) {
        setData(
          (previous) =>
            previous.map(
              (item) =>
                item.id ===
                editingPlaylist.id
                  ? {
                      ...item,

                      judul:
                        playlistForm.judul,

                      aktif:
                        playlistForm.aktif,

                      thumbnail:
                        playlistForm.thumbnail,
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


        const newPlaylist: PlaylistData =
          {
            id: newId,

            judul:
              playlistForm.judul,

            aktif:
              playlistForm.aktif,

            thumbnail:
              playlistForm.thumbnail,

            tanggalBuat:
              getToday(),

            videos: [],
          };


        setData(
          (previous) => [
            ...previous,
            newPlaylist,
          ],
        );
      }


      setIsPlaylistModalOpen(
        false,
      );
    };


  /* =====================================================
     DELETE PLAYLIST
  ===================================================== */

  const handleDeletePlaylist = (
    playlist: PlaylistData,
  ) => {
    const confirmed =
      window.confirm(
        `Hapus playlist "${playlist.judul}"?`,
      );


    if (!confirmed) {
      return;
    }


    setData(
      (previous) =>
        previous.filter(
          (item) =>
            item.id !==
            playlist.id,
        ),
    );
  };


  /* =====================================================
     LIHAT VIDEO
  ===================================================== */

  const handleViewVideos = (
    playlist: PlaylistData,
  ) => {
    setSelectedPlaylistId(
      playlist.id,
    );


    setVideoForm({
      judul: "",
      url: "",
    });
  };


  /* =====================================================
     TAMBAH VIDEO
  ===================================================== */

  const handleAddVideo =
    () => {
      if (
        !selectedPlaylist
      ) {
        return;
      }


      if (
        !videoForm.judul.trim() ||
        !videoForm.url.trim()
      ) {
        window.alert(
          "Judul dan URL video wajib diisi.",
        );

        return;
      }


      const newVideo: VideoItem =
        {
          id: Date.now(),

          judul:
            videoForm.judul,

          url:
            videoForm.url,
        };


      setData(
        (previous) =>
          previous.map(
            (playlist) =>
              playlist.id ===
              selectedPlaylist.id
                ? {
                    ...playlist,

                    videos: [
                      ...playlist.videos,
                      newVideo,
                    ],
                  }
                : playlist,
          ),
      );


      setVideoForm({
        judul: "",
        url: "",
      });
    };


  /* =====================================================
     DELETE VIDEO
  ===================================================== */

  const handleDeleteVideo = (
    videoId: number,
  ) => {
    if (
      !selectedPlaylist
    ) {
      return;
    }


    setData(
      (previous) =>
        previous.map(
          (playlist) =>
            playlist.id ===
            selectedPlaylist.id
              ? {
                  ...playlist,

                  videos:
                    playlist.videos.filter(
                      (video) =>
                        video.id !==
                        videoId,
                    ),
                }
              : playlist,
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
          Media › Video
        </p>


        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Playlist Video
        </h1>



        {/* =================================================
            CARD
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
                Data Playlist Video
              </h2>


              {data.length >
                0 && (
                <p className="mt-1 text-xs text-[#98A2B3]">
                  Kelola playlist dan video media PPS
                </p>
              )}

            </div>


            <button
              type="button"
              onClick={
                handleAddPlaylist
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

              Tambah Playlist
            </button>

          </div>



          {/* =================================================
              EMPTY STATE
          ================================================= */}

          {data.length === 0 ? (

            <div
              className="
                flex
                min-h-[275px]
                flex-col
                items-center
                justify-center
                px-6
                py-12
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
                  bg-[#F2F4F7]
                  text-[#98A2B3]
                "
              >
                <Play
                  size={25}
                />
              </div>


              <h3 className="mt-4 text-sm font-medium text-[#667085]">
                Belum ada playlist video
              </h3>


              <p className="mt-1 text-sm text-[#B2B9C6]">
                Klik Tambah Playlist untuk menambahkan video baru
              </p>

            </div>

          ) : (

            <>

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
                          event
                            .target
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
                      value={
                        search
                      }
                      onChange={(
                        event,
                      ) =>
                        setSearch(
                          event
                            .target
                            .value,
                        )
                      }
                      placeholder="Cari playlist..."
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

                <table className="w-full min-w-[950px]">

                  <thead className="bg-[#F9FAFB]">

                    <tr>

                      <th className="w-16 px-4 py-4 text-left text-xs font-medium text-[#667085]">
                        No
                      </th>


                      <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                        Thumbnail
                      </th>


                      <th className="px-4 py-4 text-left text-xs font-medium text-[#667085]">
                        Judul Playlist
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

                    {paginatedData.map(
                      (
                        playlist,
                        index,
                      ) => (

                        <tr
                          key={
                            playlist.id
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

                            {playlist.thumbnail ? (

                              <div className="relative h-14 w-20 overflow-hidden rounded-lg">

                                <img
                                  src={
                                    playlist.thumbnail
                                  }
                                  alt={
                                    playlist.judul
                                  }
                                  className="h-full w-full object-cover"
                                />


                                <div className="absolute inset-0 flex items-center justify-center bg-black/15">

                                  <Play
                                    size={18}
                                    className="text-white"
                                    fill="currentColor"
                                  />

                                </div>

                              </div>

                            ) : (

                              <div
                                className="
                                  flex
                                  h-14
                                  w-20
                                  items-center
                                  justify-center
                                  rounded-lg
                                  bg-[#F2F4F7]
                                  text-[#98A2B3]
                                "
                              >
                                <VideoIcon
                                  size={22}
                                />
                              </div>

                            )}

                          </td>


                          {/* JUDUL */}

                          <td className="px-4 py-4">

                            <p className="text-sm font-medium text-[#101828]">
                              {
                                playlist.judul
                              }
                            </p>


                            <p className="mt-1 text-xs text-[#98A2B3]">
                              {
                                playlist.videos
                                  .length
                              }{" "}
                              video
                            </p>

                          </td>


                          {/* STATUS */}

                          <td className="px-4 py-4">

                            <span
                              className={
                                playlist.aktif
                                  ? "inline-flex rounded-full bg-[#ECFDF3] px-2.5 py-1 text-xs font-medium text-[#027A48]"
                                  : "inline-flex rounded-full bg-[#F2F4F7] px-2.5 py-1 text-xs font-medium text-[#667085]"
                              }
                            >
                              {playlist.aktif
                                ? "Ya"
                                : "Tidak"}
                            </span>

                          </td>


                          {/* TANGGAL */}

                          <td className="whitespace-nowrap px-4 py-4 text-sm text-[#667085]">
                            {formatTanggal(
                              playlist.tanggalBuat,
                            )}
                          </td>


                          {/* OPSI */}

                          <td className="px-4 py-4">

                            <div className="flex items-center justify-end gap-2">

                              <button
                                type="button"
                                onClick={() =>
                                  handleViewVideos(
                                    playlist,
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
                                  hover:bg-[#DFF2FE]
                                "
                              >
                                <Eye
                                  size={14}
                                />

                                Lihat Video
                              </button>


                              <button
                                type="button"
                                onClick={() =>
                                  handleEditPlaylist(
                                    playlist,
                                  )
                                }
                                title="Edit playlist"
                                className="
                                  flex
                                  h-8
                                  w-8
                                  items-center
                                  justify-center
                                  rounded-lg
                                  text-[#0EA5E9]
                                  hover:bg-[#EFF8FF]
                                "
                              >
                                <Pencil
                                  size={16}
                                />
                              </button>


                              <button
                                type="button"
                                onClick={() =>
                                  handleDeletePlaylist(
                                    playlist,
                                  )
                                }
                                title="Hapus playlist"
                                className="
                                  flex
                                  h-8
                                  w-8
                                  items-center
                                  justify-center
                                  rounded-lg
                                  text-[#F04438]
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

                      ),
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

            </>

          )}

        </section>

      </main>



      {/* =====================================================
          ADD / EDIT PLAYLIST MODAL
      ===================================================== */}

      {isPlaylistModalOpen && (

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

          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">

            {/* HEADER */}

            <div className="flex items-center justify-between border-b border-[#EAECF0] px-6 py-5">

              <div>

                <h2 className="text-lg font-semibold text-[#101828]">
                  {editingPlaylist
                    ? "Edit Playlist"
                    : "Tambah Playlist"}
                </h2>


                <p className="mt-1 text-xs text-[#98A2B3]">
                  Lengkapi informasi playlist video.
                </p>

              </div>


              <button
                type="button"
                onClick={() =>
                  setIsPlaylistModalOpen(
                    false,
                  )
                }
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#667085] hover:bg-[#F2F4F7]"
              >
                <X
                  size={19}
                />
              </button>

            </div>



            {/* FORM */}

            <div className="space-y-5 p-6">

              {/* THUMBNAIL */}

              <div>

                <label className="mb-2 block text-sm font-medium text-[#344054]">
                  Thumbnail
                </label>


                {playlistForm.thumbnail ? (

                  <div className="relative h-40 w-full overflow-hidden rounded-xl border border-[#EAECF0]">

                    <img
                      src={
                        playlistForm.thumbnail
                      }
                      alt="Thumbnail"
                      className="h-full w-full object-cover"
                    />


                    <button
                      type="button"
                      onClick={() =>
                        setPlaylistForm(
                          (
                            previous,
                          ) => ({
                            ...previous,
                            thumbnail: "",
                          }),
                        )
                      }
                      className="
                        absolute
                        right-3
                        top-3
                        flex
                        h-8
                        w-8
                        items-center
                        justify-center
                        rounded-lg
                        bg-white
                        text-[#F04438]
                        shadow
                      "
                    >
                      <Trash2
                        size={15}
                      />
                    </button>

                  </div>

                ) : (

                  <label
                    className="
                      flex
                      h-32
                      cursor-pointer
                      flex-col
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-dashed
                      border-[#D0D5DD]
                      bg-[#F9FAFB]
                      text-[#667085]
                      hover:border-[#0EA5E9]
                    "
                  >

                    <Upload
                      size={22}
                    />


                    <span className="mt-2 text-sm">
                      Upload thumbnail
                    </span>


                    <input
                      type="file"
                      accept="image/*"
                      onChange={
                        handleThumbnailUpload
                      }
                      className="hidden"
                    />

                  </label>

                )}

              </div>


              {/* JUDUL */}

              <div>

                <label className="mb-2 block text-sm font-medium text-[#344054]">
                  Judul Playlist
                </label>


                <input
                  value={
                    playlistForm.judul
                  }
                  onChange={(
                    event,
                  ) =>
                    setPlaylistForm(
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
                  placeholder="Contoh: Area Entrance"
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


              {/* STATUS */}

              <div>

                <label className="mb-2 block text-sm font-medium text-[#344054]">
                  Status Playlist
                </label>


                <div className="flex gap-3">

                  <button
                    type="button"
                    onClick={() =>
                      setPlaylistForm(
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
                        playlistForm.aktif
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
                      setPlaylistForm(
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
                        !playlistForm.aktif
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

            <div className="flex justify-end gap-3 border-t border-[#EAECF0] px-6 py-4">

              <button
                type="button"
                onClick={() =>
                  setIsPlaylistModalOpen(
                    false,
                  )
                }
                className="rounded-lg border border-[#D0D5DD] px-4 py-2.5 text-sm font-medium text-[#344054]"
              >
                Batal
              </button>


              <button
                type="button"
                onClick={
                  handleSavePlaylist
                }
                className="rounded-lg bg-[#0EA5E9] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0284C7]"
              >
                {editingPlaylist
                  ? "Simpan Perubahan"
                  : "Tambah Playlist"}
              </button>

            </div>

          </div>

        </div>

      )}



      {/* =====================================================
          ISI PLAYLIST MODAL
      ===================================================== */}

      {selectedPlaylist && (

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

          <div className="max-h-[88vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-xl">

            {/* HEADER */}

            <div className="flex items-center justify-between border-b border-[#EAECF0] px-6 py-5">

              <div>

                <p className="text-xs font-medium text-[#98A2B3]">
                  Playlist
                </p>


                <h2 className="mt-1 text-lg font-semibold text-[#101828]">
                  {
                    selectedPlaylist.judul
                  }
                </h2>


                <p className="mt-1 text-xs text-[#98A2B3]">
                  {
                    selectedPlaylist
                      .videos.length
                  }{" "}
                  video
                </p>

              </div>


              <button
                type="button"
                onClick={() =>
                  setSelectedPlaylistId(
                    null,
                  )
                }
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#667085] hover:bg-[#F2F4F7]"
              >
                <X
                  size={19}
                />
              </button>

            </div>



            {/* ADD VIDEO */}

            <div className="border-b border-[#EAECF0] bg-[#F9FAFB] p-5">

              <p className="mb-3 text-sm font-semibold text-[#344054]">
                Tambah Video
              </p>


              <div className="flex gap-3">

                <input
                  value={
                    videoForm.judul
                  }
                  onChange={(
                    event,
                  ) =>
                    setVideoForm(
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
                  placeholder="Judul video"
                  className="
                    min-w-0
                    flex-1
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
                />


                <input
                  value={
                    videoForm.url
                  }
                  onChange={(
                    event,
                  ) =>
                    setVideoForm(
                      (
                        previous,
                      ) => ({
                        ...previous,

                        url:
                          event
                            .target
                            .value,
                      }),
                    )
                  }
                  placeholder="URL video"
                  className="
                    min-w-0
                    flex-[1.5]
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
                />


                <button
                  type="button"
                  onClick={
                    handleAddVideo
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
                  "
                >
                  <Plus
                    size={16}
                  />

                  Tambah
                </button>

              </div>

            </div>



            {/* VIDEO LIST */}

            <div className="max-h-[55vh] overflow-y-auto p-5">

              {selectedPlaylist
                .videos.length >
              0 ? (

                <div className="space-y-3">

                  {selectedPlaylist.videos.map(
                    (
                      video,
                      index,
                    ) => (

                      <div
                        key={
                          video.id
                        }
                        className="
                          flex
                          items-center
                          gap-4
                          rounded-xl
                          border
                          border-[#EAECF0]
                          p-4
                        "
                      >

                        <div
                          className="
                            flex
                            h-11
                            w-11
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            bg-[#EFF8FF]
                            text-[#0EA5E9]
                          "
                        >
                          <Play
                            size={19}
                          />
                        </div>


                        <div className="min-w-0 flex-1">

                          <p className="text-xs text-[#98A2B3]">
                            Video{" "}
                            {index +
                              1}
                          </p>


                          <p className="mt-0.5 truncate text-sm font-medium text-[#101828]">
                            {
                              video.judul
                            }
                          </p>


                          <p className="mt-1 truncate text-xs text-[#98A2B3]">
                            {
                              video.url
                            }
                          </p>

                        </div>


                        <a
                          href={
                            video.url
                          }
                          target="_blank"
                          rel="noreferrer"
                          className="
                            flex
                            h-9
                            w-9
                            items-center
                            justify-center
                            rounded-lg
                            text-[#0EA5E9]
                            hover:bg-[#EFF8FF]
                          "
                          title="Buka video"
                        >
                          <ExternalLink
                            size={16}
                          />
                        </a>


                        <button
                          type="button"
                          onClick={() =>
                            handleDeleteVideo(
                              video.id,
                            )
                          }
                          className="
                            flex
                            h-9
                            w-9
                            items-center
                            justify-center
                            rounded-lg
                            text-[#F04438]
                            hover:bg-[#FEF3F2]
                          "
                        >
                          <Trash2
                            size={16}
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
                    min-h-[230px]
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
                      bg-[#F2F4F7]
                      text-[#98A2B3]
                    "
                  >
                    <Play
                      size={25}
                    />
                  </div>


                  <h3 className="mt-4 text-sm font-medium text-[#667085]">
                    Playlist masih kosong
                  </h3>


                  <p className="mt-1 text-sm text-[#B2B9C6]">
                    Tambahkan video menggunakan form di atas.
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