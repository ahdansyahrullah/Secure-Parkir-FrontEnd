import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  CheckCircle2,
  Eye,
  Home,
  Save,
  ShoppingCart,
  X,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";


/* =====================================================
   TYPES
===================================================== */

type SettingCardProps = {
  title: string;
  subtitle: string;

  value: string;
  savedValue: string;

  icon: ReactNode;

  placeholder: string;

  onChange: (
    value: string,
  ) => void;

  onSave: () => void;
};


/* =====================================================
   HELPERS
===================================================== */

const textToLines = (
  value: string,
): string[] => {
  return value
    .split("\n")
    .map((line) =>
      line.trim(),
    )
    .filter(Boolean);
};


const removeNumberPrefix = (
  value: string,
): string => {
  return value.replace(
    /^\d+[\.\)]\s*/,
    "",
  );
};


/* =====================================================
   SETTING CARD
===================================================== */

function SettingCard({
  title,
  subtitle,
  value,
  savedValue,
  icon,
  placeholder,
  onChange,
  onSave,
}: SettingCardProps) {
  const [
    isPreviewOpen,
    setIsPreviewOpen,
  ] = useState(false);


  const lines = useMemo(
    () =>
      textToLines(
        value,
      ),
    [value],
  );


  const hasChanges =
    value !==
    savedValue;


  return (
    <>
      <section
        className="
          flex
          min-h-[430px]
          flex-col
          rounded-2xl
          border
          border-[#EAECF0]
          bg-white
        "
      >

        {/* =================================================
            HEADER CARD
        ================================================= */}

        <div
          className="
            flex
            items-start
            gap-4
            border-b
            border-[#EAECF0]
            px-6
            py-5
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
            {icon}
          </div>


          <div className="min-w-0">

            <div
              className="
                flex
                flex-wrap
                items-center
                gap-2
              "
            >

              <h2
                className="
                  text-base
                  font-semibold
                  text-[#101828]
                "
              >
                {title}
              </h2>


              {hasChanges && (
                <span
                  className="
                    rounded-full
                    bg-[#FFFAEB]
                    px-2.5
                    py-1
                    text-[11px]
                    font-medium
                    text-[#B54708]
                  "
                >
                  Belum disimpan
                </span>
              )}

            </div>


            <p
              className="
                mt-1
                text-sm
                leading-5
                text-[#98A2B3]
              "
            >
              {subtitle}
            </p>

          </div>

        </div>



        {/* =================================================
            EDITOR
        ================================================= */}

        <div
          className="
            flex
            flex-1
            flex-col
            p-6
          "
        >

          <div
            className="
              flex
              items-center
              justify-between
              gap-4
            "
          >

            <div>

              <label
                className="
                  block
                  text-sm
                  font-semibold
                  text-[#344054]
                "
              >
                Edit Konten
              </label>


              <p
                className="
                  mt-1
                  text-xs
                  text-[#98A2B3]
                "
              >
                Tulis satu informasi pada setiap baris.
              </p>

            </div>


            <button
              type="button"
              onClick={() =>
                setIsPreviewOpen(
                  true,
                )
              }
              className="
                flex
                items-center
                gap-2
                rounded-lg
                border
                border-[#D0D5DD]
                bg-white
                px-3.5
                py-2
                text-sm
                font-medium
                text-[#344054]
                transition
                hover:bg-[#F9FAFB]
              "
            >
              <Eye size={16} />

              Preview
            </button>

          </div>



          <textarea
            value={value}
            onChange={(
              event,
            ) =>
              onChange(
                event.target
                  .value,
              )
            }
            rows={8}
            spellCheck
            placeholder={
              placeholder
            }
            className="
              mt-4
              min-h-[190px]
              w-full
              resize-none
              rounded-xl
              border
              border-[#D0D5DD]
              bg-white
              px-4
              py-3
              text-sm
              leading-7
              text-[#101828]
              outline-none
              transition
              placeholder:text-[#98A2B3]
              focus:border-[#0EA5E9]
              focus:ring-2
              focus:ring-[#0EA5E9]/10
            "
          />



          {/* =================================================
              FOOTER CARD
          ================================================= */}

          <div
            className="
              mt-auto
              flex
              items-center
              justify-between
              gap-4
              pt-5
            "
          >

            <div>

              <p
                className="
                  text-xs
                  text-[#98A2B3]
                "
              >
                {lines.length} poin informasi
              </p>


              {!hasChanges && (
                <p
                  className="
                    mt-1
                    text-[11px]
                    text-[#12B76A]
                  "
                >
                  Semua perubahan tersimpan
                </p>
              )}

            </div>


            <button
              type="button"
              onClick={onSave}
              disabled={
                !hasChanges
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
                disabled:cursor-not-allowed
                disabled:bg-[#D0D5DD]
              "
            >
              <Save size={16} />

              {hasChanges
                ? "Simpan Perubahan"
                : "Tersimpan"}
            </button>

          </div>

        </div>

      </section>



      {/* =====================================================
          PREVIEW MODAL
      ===================================================== */}

      {isPreviewOpen && (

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
          onClick={() =>
            setIsPreviewOpen(
              false,
            )
          }
        >

          <div
            className="
              w-full
              max-w-lg
              overflow-hidden
              rounded-2xl
              bg-white
              shadow-xl
            "
            onClick={(
              event,
            ) =>
              event.stopPropagation()
            }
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

                <p
                  className="
                    text-xs
                    font-medium
                    text-[#98A2B3]
                  "
                >
                  PREVIEW KONTEN
                </p>


                <h3
                  className="
                    mt-1
                    text-lg
                    font-semibold
                    text-[#101828]
                  "
                >
                  {title}
                </h3>

              </div>


              <button
                type="button"
                onClick={() =>
                  setIsPreviewOpen(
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
                  transition
                  hover:bg-[#F2F4F7]
                "
              >
                <X size={19} />
              </button>

            </div>



            {/* PREVIEW */}

            <div className="p-6">

              <div
                className="
                  rounded-xl
                  border
                  border-[#EAECF0]
                  bg-[#F9FAFB]
                  p-5
                "
              >

                <div
                  className="
                    flex
                    items-center
                    gap-2
                  "
                >

                  <CheckCircle2
                    size={17}
                    className="text-[#0EA5E9]"
                  />


                  <p
                    className="
                      text-xs
                      font-semibold
                      tracking-wide
                      text-[#475467]
                    "
                  >
                    INFORMASI
                  </p>

                </div>


                {lines.length >
                0 ? (

                  <ol
                    className="
                      mt-4
                      list-decimal
                      space-y-2
                      pl-5
                      text-sm
                      leading-6
                      text-[#475467]
                    "
                  >

                    {lines.map(
                      (
                        line,
                        index,
                      ) => (

                        <li
                          key={`${line}-${index}`}
                        >
                          {removeNumberPrefix(
                            line,
                          )}
                        </li>

                      ),
                    )}

                  </ol>

                ) : (

                  <p
                    className="
                      mt-4
                      text-sm
                      text-[#98A2B3]
                    "
                  >
                    Belum ada informasi yang ditulis.
                  </p>

                )}

              </div>


              <div
                className="
                  mt-5
                  flex
                  justify-end
                "
              >

                <button
                  type="button"
                  onClick={() =>
                    setIsPreviewOpen(
                      false,
                    )
                  }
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
                  Tutup Preview
                </button>

              </div>

            </div>

          </div>

        </div>

      )}
    </>
  );
}


/* =====================================================
   PAGE
===================================================== */

export default function Setting() {
  /* =====================================================
     DATA BERANDA
  ===================================================== */

  const initialBeranda =
`1. Mohon untuk memasukkan data dengan benar
2. Segera lakukan konfirmasi pemesanan
3. Jika ada kesulitan hubungi Admin kami
4. Selesai`;


  const initialTransaksi =
`1. Login ke akun
2. Pilih paket abodemen dan lakukan pemesanan
3. Transfer biaya sesuai tagihan
4. Konfirmasi transfer dengan menyertakan bukti
5. Selesai`;


  const [
    informasiBeranda,
    setInformasiBeranda,
  ] = useState(
    initialBeranda,
  );


  const [
    savedBeranda,
    setSavedBeranda,
  ] = useState(
    initialBeranda,
  );


  /* =====================================================
     DATA CARA TRANSAKSI
  ===================================================== */

  const [
    caraTransaksi,
    setCaraTransaksi,
  ] = useState(
    initialTransaksi,
  );


  const [
    savedTransaksi,
    setSavedTransaksi,
  ] = useState(
    initialTransaksi,
  );


  /* =====================================================
     TOAST
  ===================================================== */

  const [
    toastMessage,
    setToastMessage,
  ] = useState("");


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
     SAVE HANDLER
  ===================================================== */

  const handleSaveBeranda =
    () => {
      setSavedBeranda(
        informasiBeranda,
      );


      setToastMessage(
        "Informasi Beranda berhasil disimpan.",
      );
    };


  const handleSaveTransaksi =
    () => {
      setSavedTransaksi(
        caraTransaksi,
      );


      setToastMessage(
        "Cara Transaksi berhasil disimpan.",
      );
    };


  /* =====================================================
     JSX
  ===================================================== */

  return (
    <div
      className="
        min-h-screen
        bg-[#F7F8FA]
      "
    >

      <Sidebar />

      <Navbar />


      <main
        className="
          ml-64
          p-8
        "
      >

        {/* =================================================
            HEADER
        ================================================= */}

        <p
          className="
            text-sm
            text-[#98A2B3]
          "
        >
          Setting
        </p>


        <h1
          className="
            mt-2
            text-2xl
            font-bold
            text-[#101828]
          "
        >
          Setting
        </h1>


        <p
          className="
            mt-1
            text-sm
            text-[#98A2B3]
          "
        >
          Kelola informasi dan panduan yang ditampilkan pada halaman user.
        </p>



        {/* =================================================
            CONTENT
        ================================================= */}

        <div
          className="
            mt-6
            grid
            grid-cols-1
            gap-5
            xl:grid-cols-2
          "
        >

          {/* =================================================
              INFORMASI BERANDA
          ================================================= */}

          <SettingCard
            title="Informasi Beranda"
            subtitle="Informasi yang ditampilkan pada halaman utama pengguna."
            value={
              informasiBeranda
            }
            savedValue={
              savedBeranda
            }
            onChange={
              setInformasiBeranda
            }
            onSave={
              handleSaveBeranda
            }
            placeholder={
              "1. Masukkan informasi pertama\n2. Masukkan informasi berikutnya"
            }
            icon={
              <Home size={20} />
            }
          />


          {/* =================================================
              CARA TRANSAKSI
          ================================================= */}

          <SettingCard
            title="Cara Transaksi"
            subtitle="Panduan atau prosedur transaksi yang ditampilkan kepada pengguna."
            value={
              caraTransaksi
            }
            savedValue={
              savedTransaksi
            }
            onChange={
              setCaraTransaksi
            }
            onSave={
              handleSaveTransaksi
            }
            placeholder={
              "1. Login ke akun\n2. Pilih layanan\n3. Lakukan pembayaran"
            }
            icon={
              <ShoppingCart
                size={20}
              />
            }
          />

        </div>

      </main>



      {/* =====================================================
          SUCCESS TOAST
      ===================================================== */}

      {toastMessage && (

        <div
          className="
            fixed
            bottom-6
            right-6
            z-[150]
            flex
            min-w-[320px]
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

            <p
              className="
                text-sm
                font-semibold
                text-[#101828]
              "
            >
              Berhasil
            </p>


            <p
              className="
                mt-0.5
                text-xs
                text-[#667085]
              "
            >
              {toastMessage}
            </p>

          </div>

        </div>

      )}

    </div>
  );
}