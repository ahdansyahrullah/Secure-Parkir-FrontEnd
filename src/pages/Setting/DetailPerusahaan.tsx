import {
  useEffect,
  useState,
  type ChangeEvent,
} from "react";

import {
  Building2,
  CheckCircle2,
  ImagePlus,
  MapPin,
  Save,
  StickyNote,
  Trash2,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";


/* =====================================================
   TYPES
===================================================== */

type CompanyData = {
  namaPerusahaan: string;
  alamatPerusahaan: string;
  note: string;

  logoUrl: string;
  logoName: string;
};


/* =====================================================
   INITIAL DATA
===================================================== */

const initialCompany: CompanyData = {
  namaPerusahaan: "PPS",

  alamatPerusahaan:
    "JAKARTA",

  note:
    "Putra Perwira Sejati",

  logoUrl: "",

  logoName: "",
};


/* =====================================================
   COMPONENT
===================================================== */

export default function DetailPerusahaan() {
  const [
    form,
    setForm,
  ] =
    useState<CompanyData>(
      initialCompany,
    );


  const [
    savedData,
    setSavedData,
  ] =
    useState<CompanyData>(
      initialCompany,
    );


  const [
    toastMessage,
    setToastMessage,
  ] = useState("");


  /* =====================================================
     CHECK CHANGES
  ===================================================== */

  const hasChanges =
    JSON.stringify(form) !==
    JSON.stringify(
      savedData,
    );


  /* =====================================================
     UPLOAD LOGO
  ===================================================== */

  const handleLogoUpload = (
    event:
      ChangeEvent<HTMLInputElement>,
  ) => {
    const file =
      event.target.files?.[0];


    if (!file) {
      return;
    }


    const allowedTypes = [
      "image/png",
      "image/jpeg",
    ];


    if (
      !allowedTypes.includes(
        file.type,
      )
    ) {
      window.alert(
        "Format logo harus PNG, JPG, atau JPEG.",
      );

      event.target.value =
        "";

      return;
    }


    const maxSize =
      2 * 1024 * 1024;


    if (
      file.size >
      maxSize
    ) {
      window.alert(
        "Ukuran logo maksimal 2 MB.",
      );

      event.target.value =
        "";

      return;
    }


    const logoUrl =
      URL.createObjectURL(
        file,
      );


    setForm(
      (previous) => ({
        ...previous,

        logoUrl,

        logoName:
          file.name,
      }),
    );


    event.target.value =
      "";
  };


  /* =====================================================
     REMOVE LOGO
  ===================================================== */

  const handleRemoveLogo =
    () => {
      setForm(
        (previous) => ({
          ...previous,

          logoUrl: "",

          logoName: "",
        }),
      );
    };


  /* =====================================================
     SAVE
  ===================================================== */

  const handleSave = () => {
    if (
      !form.namaPerusahaan.trim()
    ) {
      window.alert(
        "Nama perusahaan wajib diisi.",
      );

      return;
    }


    if (
      !form.alamatPerusahaan.trim()
    ) {
      window.alert(
        "Alamat perusahaan wajib diisi.",
      );

      return;
    }


    /*
     * Nanti saat backend sudah dibuat,
     * proses API disimpan di sini.
     */

    setSavedData({
      ...form,
    });


    setToastMessage(
      "Detail perusahaan berhasil disimpan.",
    );
  };


  /* =====================================================
     TOAST
  ===================================================== */

  useEffect(() => {
    if (!toastMessage) {
      return;
    }


    const timeout =
      window.setTimeout(
        () => {
          setToastMessage(
            "",
          );
        },
        2500,
      );


    return () => {
      window.clearTimeout(
        timeout,
      );
    };
  }, [
    toastMessage,
  ]);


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
          Setting › Detail Perusahaan
        </p>


        <h1 className="mt-2 text-2xl font-bold text-[#101828]">
          Detail Perusahaan
        </h1>


        <p className="mt-1 text-sm text-[#98A2B3]">
          Kelola identitas dan informasi perusahaan yang digunakan pada sistem PPS.
        </p>



        {/* =================================================
            MAIN CARD
        ================================================= */}

        <section
          className="
            mt-6
            grid
            overflow-hidden
            rounded-2xl
            border
            border-[#EAECF0]
            bg-white
            xl:grid-cols-[340px_1fr]
          "
        >

          {/* =================================================
              LEFT — COMPANY IDENTITY
          ================================================= */}

          <div
            className="
              border-b
              border-[#EAECF0]
              bg-[#FCFCFD]
              p-7
              xl:border-b-0
              xl:border-r
            "
          >

            <p
              className="
                text-xs
                font-semibold
                uppercase
                tracking-wide
                text-[#667085]
              "
            >
              Identitas Perusahaan
            </p>


            <p className="mt-1 text-sm text-[#98A2B3]">
              Logo dan identitas utama perusahaan.
            </p>



            {/* LOGO */}

            <div className="mt-8 flex flex-col items-center">

              {form.logoUrl ? (

                <div
                  className="
                    relative
                    flex
                    h-36
                    w-36
                    items-center
                    justify-center
                    overflow-hidden
                    rounded-2xl
                    border
                    border-[#EAECF0]
                    bg-white
                    shadow-sm
                  "
                >

                  <img
                    src={
                      form.logoUrl
                    }
                    alt="Logo perusahaan"
                    className="
                      h-full
                      w-full
                      object-contain
                      p-3
                    "
                  />

                </div>

              ) : (

                <div
                  className="
                    flex
                    h-36
                    w-36
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    border-[#B9E6FE]
                    bg-[#E0F2FE]
                    text-4xl
                    font-bold
                    text-[#0EA5E9]
                  "
                >
                  {form.namaPerusahaan
                    .trim()
                    .charAt(0)
                    .toUpperCase() ||
                    "P"}
                </div>

              )}



              {/* COMPANY NAME */}

              <h2
                className="
                  mt-5
                  text-center
                  text-xl
                  font-bold
                  text-[#101828]
                "
              >
                {form.namaPerusahaan ||
                  "Nama Perusahaan"}
              </h2>


              <p
                className="
                  mt-1
                  text-center
                  text-sm
                  text-[#98A2B3]
                "
              >
                Putra Perwira Sejati
              </p>



              {/* UPLOAD */}

              <div
                className="
                  mt-6
                  flex
                  items-center
                  gap-2
                "
              >

                <label
                  className="
                    flex
                    cursor-pointer
                    items-center
                    gap-2
                    rounded-lg
                    border
                    border-[#D0D5DD]
                    bg-white
                    px-3.5
                    py-2.5
                    text-sm
                    font-medium
                    text-[#344054]
                    transition
                    hover:bg-[#F9FAFB]
                  "
                >

                  <ImagePlus
                    size={16}
                  />

                  {form.logoUrl
                    ? "Ganti Logo"
                    : "Upload Logo"}


                  <input
                    type="file"
                    accept="image/png,image/jpeg"
                    onChange={
                      handleLogoUpload
                    }
                    className="hidden"
                  />

                </label>


                {form.logoUrl && (

                  <button
                    type="button"
                    onClick={
                      handleRemoveLogo
                    }
                    title="Hapus logo"
                    className="
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-lg
                      border
                      border-[#FEE4E2]
                      bg-white
                      text-[#F04438]
                      transition
                      hover:bg-[#FEF3F2]
                    "
                  >
                    <Trash2
                      size={16}
                    />
                  </button>

                )}

              </div>


              <p
                className="
                  mt-3
                  text-center
                  text-xs
                  leading-5
                  text-[#98A2B3]
                "
              >
                PNG, JPG atau JPEG
                <br />
                Maksimal 2 MB
              </p>


              {form.logoName && (

                <p
                  className="
                    mt-2
                    max-w-[220px]
                    truncate
                    text-center
                    text-xs
                    font-medium
                    text-[#667085]
                  "
                >
                  {form.logoName}
                </p>

              )}

            </div>



            {/* INFO LOCATION */}

            <div
              className="
                mt-8
                border-t
                border-[#EAECF0]
                pt-5
              "
            >

              <div
                className="
                  flex
                  items-start
                  gap-3
                "
              >

                <MapPin
                  size={17}
                  className="
                    mt-0.5
                    shrink-0
                    text-[#98A2B3]
                  "
                />


                <div>

                  <p className="text-xs text-[#98A2B3]">
                    Lokasi Utama
                  </p>


                  <p className="mt-1 text-sm font-medium text-[#344054]">
                    {form.alamatPerusahaan ||
                      "-"}
                  </p>

                </div>

              </div>

            </div>

          </div>



          {/* =================================================
              RIGHT — FORM
          ================================================= */}

          <div className="p-7">

            {/* HEADER */}

            <div
              className="
                flex
                items-start
                justify-between
                gap-4
                border-b
                border-[#EAECF0]
                pb-5
              "
            >

              <div
                className="
                  flex
                  items-start
                  gap-3
                "
              >

                <div
                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-[#EFF8FF]
                    text-[#0EA5E9]
                  "
                >
                  <Building2
                    size={19}
                  />
                </div>


                <div>

                  <h2 className="font-semibold text-[#101828]">
                    Informasi Perusahaan
                  </h2>


                  <p className="mt-1 text-sm text-[#98A2B3]">
                    Informasi ini digunakan sebagai identitas perusahaan pada sistem.
                  </p>

                </div>

              </div>



              {/* STATUS */}

              {hasChanges ? (

                <span
                  className="
                    shrink-0
                    rounded-full
                    bg-[#FFFAEB]
                    px-3
                    py-1.5
                    text-xs
                    font-medium
                    text-[#B54708]
                  "
                >
                  Belum disimpan
                </span>

              ) : (

                <span
                  className="
                    flex
                    shrink-0
                    items-center
                    gap-1.5
                    rounded-full
                    bg-[#ECFDF3]
                    px-3
                    py-1.5
                    text-xs
                    font-medium
                    text-[#027A48]
                  "
                >
                  <CheckCircle2
                    size={13}
                  />

                  Tersimpan
                </span>

              )}

            </div>



            {/* =================================================
                FORM
            ================================================= */}

            <div
              className="
                mt-6
                max-w-3xl
                space-y-5
              "
            >

              {/* NAMA PERUSAHAAN */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    text-sm
                    font-medium
                    text-[#344054]
                  "
                >
                  Nama Perusahaan
                </label>


                <input
                  type="text"
                  value={
                    form.namaPerusahaan
                  }
                  onChange={(
                    event,
                  ) =>
                    setForm(
                      (
                        previous,
                      ) => ({
                        ...previous,

                        namaPerusahaan:
                          event
                            .target
                            .value,
                      }),
                    )
                  }
                  placeholder="Masukkan nama perusahaan"
                  className="
                    w-full
                    rounded-xl
                    border
                    border-[#D0D5DD]
                    bg-white
                    px-4
                    py-3
                    text-sm
                    text-[#344054]
                    outline-none
                    transition
                    placeholder:text-[#98A2B3]
                    focus:border-[#0EA5E9]
                    focus:ring-2
                    focus:ring-[#0EA5E9]/10
                  "
                />

              </div>



              {/* ALAMAT */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    text-sm
                    font-medium
                    text-[#344054]
                  "
                >
                  Alamat Perusahaan
                </label>


                <div className="relative">

                  <MapPin
                    size={17}
                    className="
                      absolute
                      left-4
                      top-1/2
                      -translate-y-1/2
                      text-[#98A2B3]
                    "
                  />


                  <input
                    type="text"
                    value={
                      form.alamatPerusahaan
                    }
                    onChange={(
                      event,
                    ) =>
                      setForm(
                        (
                          previous,
                        ) => ({
                          ...previous,

                          alamatPerusahaan:
                            event
                              .target
                              .value,
                        }),
                      )
                    }
                    placeholder="Masukkan alamat perusahaan"
                    className="
                      w-full
                      rounded-xl
                      border
                      border-[#D0D5DD]
                      bg-white
                      py-3
                      pl-11
                      pr-4
                      text-sm
                      text-[#344054]
                      outline-none
                      transition
                      placeholder:text-[#98A2B3]
                      focus:border-[#0EA5E9]
                      focus:ring-2
                      focus:ring-[#0EA5E9]/10
                    "
                  />

                </div>

              </div>



              {/* NOTE */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    text-sm
                    font-medium
                    text-[#344054]
                  "
                >
                  Catatan
                </label>


                <div className="relative">

                  <StickyNote
                    size={17}
                    className="
                      absolute
                      left-4
                      top-4
                      text-[#98A2B3]
                    "
                  />


                  <textarea
                    value={
                      form.note
                    }
                    onChange={(
                      event,
                    ) =>
                      setForm(
                        (
                          previous,
                        ) => ({
                          ...previous,

                          note:
                            event
                              .target
                              .value,
                        }),
                      )
                    }
                    rows={5}
                    placeholder="Tambahkan catatan perusahaan..."
                    className="
                      w-full
                      resize-none
                      rounded-xl
                      border
                      border-[#D0D5DD]
                      bg-white
                      py-3
                      pl-11
                      pr-4
                      text-sm
                      leading-6
                      text-[#344054]
                      outline-none
                      transition
                      placeholder:text-[#98A2B3]
                      focus:border-[#0EA5E9]
                      focus:ring-2
                      focus:ring-[#0EA5E9]/10
                    "
                  />

                </div>

              </div>

            </div>



            {/* =================================================
                FOOTER
            ================================================= */}

            <div
              className="
                mt-8
                flex
                max-w-3xl
                items-center
                justify-between
                border-t
                border-[#EAECF0]
                pt-5
              "
            >

              <div>

                {hasChanges ? (

                  <p className="text-xs text-[#B54708]">
                    Ada perubahan yang belum disimpan.
                  </p>

                ) : (

                  <p className="text-xs text-[#12B76A]">
                    Semua perubahan sudah tersimpan.
                  </p>

                )}

              </div>


              <button
                type="button"
                disabled={
                  !hasChanges
                }
                onClick={
                  handleSave
                }
                className="
                  flex
                  items-center
                  gap-2
                  rounded-lg
                  bg-[#0EA5E9]
                  px-5
                  py-2.5
                  text-sm
                  font-medium
                  text-white
                  transition
                  hover:bg-[#0284C7]
                  disabled:cursor-not-allowed
                  disabled:bg-[#D0D5DD]
                "
              >
                <Save
                  size={16}
                />


                {hasChanges
                  ? "Simpan Perubahan"
                  : "Tersimpan"}

              </button>

            </div>

          </div>

        </section>

      </main>



      {/* =====================================================
          TOAST
      ===================================================== */}

      {toastMessage && (

        <div
          className="
            fixed
            bottom-6
            right-6
            z-[150]
            flex
            min-w-[330px]
            items-center
            gap-3
            rounded-xl
            border
            border-[#ABEFC6]
            bg-white
            px-4
            py-3.5
            shadow-lg
          "
        >

          <div
            className="
              flex
              h-9
              w-9
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-[#ECFDF3]
              text-[#12B76A]
            "
          >
            <CheckCircle2
              size={19}
            />
          </div>


          <div>

            <p className="text-sm font-semibold text-[#101828]">
              Berhasil
            </p>


            <p className="mt-0.5 text-xs text-[#667085]">
              {toastMessage}
            </p>

          </div>

        </div>

      )}

    </div>
  );
}