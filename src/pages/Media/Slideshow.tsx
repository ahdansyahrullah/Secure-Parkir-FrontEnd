import {
  useState,
  type ChangeEvent,
} from "react";

import {
  Image as ImageIcon,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";


/* =====================================================
   TYPES
===================================================== */

type SlideshowData = {
  id: number;
  namaFile: string;
  imageUrl: string;
  keterangan: string;
  aktif: boolean;
};


type SlideshowForm = {
  namaFile: string;
  imageUrl: string;
  keterangan: string;
  aktif: boolean;
};


/* =====================================================
   DUMMY DATA
===================================================== */

const initialData: SlideshowData[] = [
  {
    id: 1,
    namaFile: "slide_001.jpg",
    imageUrl: "",
    keterangan: "fdf",
    aktif: true,
  },
];


/* =====================================================
   COMPONENT
===================================================== */

export default function Slideshow() {
  const [
    data,
    setData,
  ] = useState<SlideshowData[]>(
    initialData,
  );


  const [
    isModalOpen,
    setIsModalOpen,
  ] = useState(false);


  const [
    editingSlide,
    setEditingSlide,
  ] =
    useState<SlideshowData | null>(
      null,
    );


  const [
    form,
    setForm,
  ] = useState<SlideshowForm>({
    namaFile: "",
    imageUrl: "",
    keterangan: "",
    aktif: true,
  });


  /* =====================================================
     TAMBAH
  ===================================================== */

  const handleAdd = () => {
    setEditingSlide(null);

    setForm({
      namaFile: "",
      imageUrl: "",
      keterangan: "",
      aktif: true,
    });

    setIsModalOpen(true);
  };


  /* =====================================================
     EDIT
  ===================================================== */

  const handleEdit = (
    item: SlideshowData,
  ) => {
    setEditingSlide(item);

    setForm({
      namaFile: item.namaFile,
      imageUrl: item.imageUrl,
      keterangan: item.keterangan,
      aktif: item.aktif,
    });

    setIsModalOpen(true);
  };


  /* =====================================================
     UPLOAD IMAGE
  ===================================================== */

  const handleImageUpload = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const file =
      event.target.files?.[0];

    if (!file) {
      return;
    }


    const imageUrl =
      URL.createObjectURL(file);


    setForm(
      (previous) => ({
        ...previous,

        namaFile: file.name,

        imageUrl,
      }),
    );


    event.target.value = "";
  };


  /* =====================================================
     SAVE
  ===================================================== */

  const handleSave = () => {
    if (!form.namaFile) {
      window.alert(
        "Gambar slider wajib dipilih.",
      );

      return;
    }


    if (
      !form.keterangan.trim()
    ) {
      window.alert(
        "Keterangan slider wajib diisi.",
      );

      return;
    }


    if (editingSlide) {
      setData(
        (previous) =>
          previous.map(
            (item) =>
              item.id ===
              editingSlide.id
                ? {
                    ...item,

                    namaFile:
                      form.namaFile,

                    imageUrl:
                      form.imageUrl,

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


      const newSlide: SlideshowData =
        {
          id: newId,

          namaFile:
            form.namaFile,

          imageUrl:
            form.imageUrl,

          keterangan:
            form.keterangan,

          aktif:
            form.aktif,
        };


      setData(
        (previous) => [
          ...previous,
          newSlide,
        ],
      );
    }


    setIsModalOpen(false);
  };


  /* =====================================================
     DELETE
  ===================================================== */

  const handleDelete = (
    item: SlideshowData,
  ) => {
    const confirmed =
      window.confirm(
        `Hapus slideshow "${item.namaFile}"?`,
      );


    if (!confirmed) {
      return;
    }


    setData(
      (previous) =>
        previous.filter(
          (slide) =>
            slide.id !==
            item.id,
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
          Media › Slideshow
        </p>


        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Slideshow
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
                Slideshow Halaman User
              </h2>


              <p className="mt-1 text-xs text-[#98A2B3]">
                Kelola gambar slider yang ditampilkan pada halaman user
              </p>

            </div>


            <button
              type="button"
              onClick={handleAdd}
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
              <Plus size={17} />

              Tambah Slideshow
            </button>

          </div>



          {/* =================================================
              EMPTY STATE
          ================================================= */}

          {data.length === 0 ? (

            <div
              className="
                flex
                min-h-[280px]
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
                <ImageIcon size={25} />
              </div>


              <h3 className="mt-4 text-sm font-medium text-[#667085]">
                Belum ada slideshow
              </h3>


              <p className="mt-1 text-sm text-[#B2B9C6]">
                Klik Tambah Slideshow untuk menambahkan gambar slider.
              </p>

            </div>

          ) : (

            /* =================================================
               TABLE
            ================================================= */

            <div className="overflow-x-auto">

              <table className="w-full min-w-[900px]">

                <thead className="bg-[#F9FAFB]">

                  <tr>

                    <th
                      className="
                        w-20
                        px-5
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
                        px-5
                        py-4
                        text-left
                        text-xs
                        font-medium
                        text-[#667085]
                      "
                    >
                      Gambar Slider
                    </th>


                    <th
                      className="
                        px-5
                        py-4
                        text-left
                        text-xs
                        font-medium
                        text-[#667085]
                      "
                    >
                      Ket. Slider
                    </th>


                    <th
                      className="
                        px-5
                        py-4
                        text-left
                        text-xs
                        font-medium
                        text-[#667085]
                      "
                    >
                      Aktif
                    </th>


                    <th
                      className="
                        px-5
                        py-4
                        text-right
                        text-xs
                        font-medium
                        text-[#667085]
                      "
                    >
                      Opsi
                    </th>

                  </tr>

                </thead>



                <tbody>

                  {data.map(
                    (
                      item,
                      index,
                    ) => (

                      <tr
                        key={item.id}
                        className="
                          border-b
                          border-[#F2F4F7]
                          transition
                          hover:bg-[#F9FAFB]
                        "
                      >

                        {/* NO */}

                        <td className="px-5 py-4 text-sm text-[#98A2B3]">
                          {index + 1}
                        </td>


                        {/* IMAGE */}

                        <td className="px-5 py-4">

                          <div className="flex items-center gap-3">

                            {item.imageUrl ? (

                              <img
                                src={item.imageUrl}
                                alt={
                                  item.keterangan
                                }
                                className="
                                  h-14
                                  w-24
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
                                  h-14
                                  w-24
                                  items-center
                                  justify-center
                                  rounded-lg
                                  bg-[#EFF8FF]
                                  text-[#0EA5E9]
                                "
                              >
                                <ImageIcon
                                  size={21}
                                />
                              </div>

                            )}


                            <div>

                              <p className="text-sm font-medium text-[#344054]">
                                {item.namaFile}
                              </p>


                              {!item.imageUrl && (

                                <p className="mt-1 text-xs text-[#98A2B3]">
                                  Preview belum tersedia
                                </p>

                              )}

                            </div>

                          </div>

                        </td>


                        {/* DESCRIPTION */}

                        <td className="px-5 py-4 text-sm text-[#344054]">
                          {item.keterangan}
                        </td>


                        {/* STATUS */}

                        <td className="px-5 py-4">

                          <span
                            className={
                              item.aktif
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
                            {item.aktif
                              ? "Ya"
                              : "Tidak"}
                          </span>

                        </td>


                        {/* ACTION */}

                        <td className="px-5 py-4">

                          <div className="flex items-center justify-end gap-2">

                            <button
                              type="button"
                              onClick={() =>
                                handleEdit(
                                  item,
                                )
                              }
                              title="Edit slideshow"
                              className="
                                flex
                                h-9
                                w-9
                                items-center
                                justify-center
                                rounded-lg
                                text-[#0EA5E9]
                                transition
                                hover:bg-[#EFF8FF]
                              "
                            >
                              <Pencil size={16} />
                            </button>


                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(
                                  item,
                                )
                              }
                              title="Hapus slideshow"
                              className="
                                flex
                                h-9
                                w-9
                                items-center
                                justify-center
                                rounded-lg
                                text-[#F04438]
                                transition
                                hover:bg-[#FEF3F2]
                              "
                            >
                              <Trash2 size={16} />
                            </button>

                          </div>

                        </td>

                      </tr>

                    ),
                  )}

                </tbody>

              </table>

            </div>

          )}

        </section>

      </main>



      {/* =====================================================
          ADD / EDIT MODAL
      ===================================================== */}

      {isModalOpen && (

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
              max-w-xl
              overflow-hidden
              rounded-2xl
              bg-white
              shadow-xl
            "
          >

            {/* MODAL HEADER */}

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
                  {editingSlide
                    ? "Edit Slideshow"
                    : "Tambah Slideshow"}
                </h2>


                <p className="mt-1 text-xs text-[#98A2B3]">
                  Tentukan gambar, keterangan, dan status slider.
                </p>

              </div>


              <button
                type="button"
                onClick={() =>
                  setIsModalOpen(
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
                <X size={19} />
              </button>

            </div>



            {/* =================================================
                FORM
            ================================================= */}

            <div className="space-y-5 p-6">

              {/* IMAGE */}

              <div>

                <label className="mb-2 block text-sm font-medium text-[#344054]">
                  Gambar Slider
                </label>


                {form.imageUrl ? (

                  <div
                    className="
                      relative
                      overflow-hidden
                      rounded-xl
                      border
                      border-[#EAECF0]
                    "
                  >

                    <img
                      src={form.imageUrl}
                      alt="Preview slider"
                      className="
                        h-52
                        w-full
                        object-cover
                      "
                    />


                    <div
                      className="
                        absolute
                        inset-x-0
                        bottom-0
                        flex
                        items-center
                        justify-between
                        bg-black/50
                        px-4
                        py-3
                      "
                    >

                      <p className="truncate text-xs text-white">
                        {form.namaFile}
                      </p>


                      <button
                        type="button"
                        onClick={() =>
                          setForm(
                            (
                              previous,
                            ) => ({
                              ...previous,

                              namaFile:
                                "",

                              imageUrl:
                                "",
                            }),
                          )
                        }
                        className="
                          flex
                          h-8
                          w-8
                          shrink-0
                          items-center
                          justify-center
                          rounded-lg
                          bg-white
                          text-[#F04438]
                        "
                      >
                        <Trash2
                          size={15}
                        />
                      </button>

                    </div>

                  </div>

                ) : (

                  <label
                    className="
                      flex
                      min-h-[150px]
                      cursor-pointer
                      flex-col
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-dashed
                      border-[#D0D5DD]
                      bg-[#F9FAFB]
                      px-5
                      text-center
                      transition
                      hover:border-[#0EA5E9]
                      hover:bg-[#F5FBFF]
                    "
                  >

                    <div
                      className="
                        flex
                        h-11
                        w-11
                        items-center
                        justify-center
                        rounded-xl
                        bg-[#EFF8FF]
                        text-[#0EA5E9]
                      "
                    >
                      <Upload size={20} />
                    </div>


                    <p className="mt-3 text-sm font-medium text-[#344054]">
                      Upload gambar slider
                    </p>


                    <p className="mt-1 text-xs text-[#98A2B3]">
                      PNG, JPG atau JPEG
                    </p>


                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/jpg"
                      onChange={
                        handleImageUpload
                      }
                      className="hidden"
                    />

                  </label>

                )}


                {!form.imageUrl &&
                  form.namaFile && (

                    <div
                      className="
                        mt-3
                        flex
                        items-center
                        justify-between
                        rounded-lg
                        border
                        border-[#EAECF0]
                        bg-[#F9FAFB]
                        px-3
                        py-2
                      "
                    >

                      <span className="text-xs text-[#667085]">
                        {form.namaFile}
                      </span>


                      <label className="cursor-pointer text-xs font-medium text-[#0EA5E9]">

                        Ganti Gambar

                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/jpg"
                          onChange={
                            handleImageUpload
                          }
                          className="hidden"
                        />

                      </label>

                    </div>

                  )}

              </div>



              {/* KETERANGAN */}

              <div>

                <label className="mb-2 block text-sm font-medium text-[#344054]">
                  Keterangan Slider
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
                          event.target
                            .value,
                      }),
                    )
                  }
                  rows={4}
                  placeholder="Masukkan keterangan slider"
                  className="
                    w-full
                    resize-none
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



              {/* STATUS */}

              <div>

                <label className="mb-2 block text-sm font-medium text-[#344054]">
                  Status Slider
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
                      transition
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
                      transition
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



            {/* =================================================
                FOOTER
            ================================================= */}

            <div
              className="
                flex
                items-center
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
                  setIsModalOpen(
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
                  hover:bg-[#F9FAFB]
                "
              >
                Batal
              </button>


              <button
                type="button"
                onClick={
                  handleSave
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
                {editingSlide
                  ? "Simpan Perubahan"
                  : "Tambah Slideshow"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}