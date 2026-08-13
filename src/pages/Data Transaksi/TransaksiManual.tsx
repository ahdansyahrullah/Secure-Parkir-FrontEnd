import {
  type FormEvent,
  useState,
} from "react";

import {
  Car,
  Printer,
  Search,
  X,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";


type KendaraanData = {
  id: number;
  kodeTransaksi: string;
  nomorTiket: string;
  nomorKendaraan: string;
  jenisKendaraan: string;
  tanggalMasuk: string;
  lokasi: string;
};


const kendaraanData: KendaraanData[] = [
  {
    id: 1,
    kodeTransaksi: "TRX-PPS-250609-000001",
    nomorTiket: "TKT-PPS-000001",
    nomorKendaraan: "B 1234 ABC",
    jenisKendaraan: "MOTOR",
    tanggalMasuk: "2025-06-09T08:10:00",
    lokasi: "PPS Jakarta",
  },

  {
    id: 2,
    kodeTransaksi: "TRX-PPS-250609-000002",
    nomorTiket: "TKT-PPS-000002",
    nomorKendaraan: "B 5678 DEF",
    jenisKendaraan: "MOBIL",
    tanggalMasuk: "2025-06-09T09:15:00",
    lokasi: "PPS Jakarta",
  },
];


const formatTanggal = (
  value: string,
): string => {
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


export default function TransaksiManual() {
  const [
    nomorKendaraan,
    setNomorKendaraan,
  ] = useState("");

  const [
    tanggalMasuk,
    setTanggalMasuk,
  ] = useState("");

  const [
    selectedData,
    setSelectedData,
  ] = useState<KendaraanData | null>(
    null,
  );

  const [
    isTicketOpen,
    setIsTicketOpen,
  ] = useState(false);


  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const nomor = nomorKendaraan
      .trim()
      .replace(/\s+/g, " ")
      .toUpperCase();

    if (!nomor) {
      window.alert(
        "Nomor kendaraan harus diisi.",
      );

      return;
    }

    if (!tanggalMasuk) {
      window.alert(
        "Tanggal masuk harus diisi.",
      );

      return;
    }

    const ditemukan =
      kendaraanData.find((item) => {
        const nomorData =
          item.nomorKendaraan
            .replace(/\s+/g, " ")
            .toUpperCase();

        const tanggalData =
          item.tanggalMasuk.slice(
            0,
            10,
          );

        return (
          nomorData === nomor &&
          tanggalData === tanggalMasuk
        );
      });


    if (!ditemukan) {
      setSelectedData(null);

      window.alert(
        "Data kendaraan tidak ditemukan. Periksa nomor kendaraan dan tanggal masuk.",
      );

      return;
    }


    setSelectedData(ditemukan);

    setIsTicketOpen(true);
  };


  const handlePrintTicket = () => {
    if (!selectedData) {
      return;
    }

    const printWindow =
      window.open(
        "",
        "_blank",
        "width=500,height=650",
      );

    if (!printWindow) {
      window.alert(
        "Pop-up diblokir oleh browser.",
      );

      return;
    }


    printWindow.document.write(`
      <!DOCTYPE html>

      <html>
        <head>

          <title>
            ${selectedData.nomorTiket}
          </title>

          <style>

            * {
              box-sizing: border-box;
            }

            body {
              margin: 0;
              padding: 24px;
              font-family: Arial, sans-serif;
              color: #111827;
            }

            .ticket {
              width: 320px;
              margin: auto;
              border: 1px dashed #111827;
              padding: 20px;
            }

            .center {
              text-align: center;
            }

            .title {
              font-size: 20px;
              font-weight: bold;
              margin-bottom: 4px;
            }

            .subtitle {
              font-size: 12px;
              color: #667085;
            }

            .divider {
              border-top: 1px dashed #98A2B3;
              margin: 16px 0;
            }

            .row {
              display: flex;
              justify-content: space-between;
              gap: 16px;
              margin: 9px 0;
              font-size: 12px;
            }

            .label {
              color: #667085;
            }

            .value {
              font-weight: bold;
              text-align: right;
            }

            .plate {
              margin: 18px 0;
              text-align: center;
              font-size: 22px;
              font-weight: bold;
              letter-spacing: 1px;
            }

            .footer {
              margin-top: 18px;
              text-align: center;
              font-size: 10px;
              color: #667085;
            }

          </style>

        </head>

        <body>

          <div class="ticket">

            <div class="center">

              <div class="title">
                PPS PARKING
              </div>

              <div class="subtitle">
                Tiket Parkir
              </div>

            </div>


            <div class="divider"></div>


            <div class="plate">
              ${selectedData.nomorKendaraan}
            </div>


            <div class="row">

              <span class="label">
                No Tiket
              </span>

              <span class="value">
                ${selectedData.nomorTiket}
              </span>

            </div>


            <div class="row">

              <span class="label">
                Kode Transaksi
              </span>

              <span class="value">
                ${selectedData.kodeTransaksi}
              </span>

            </div>


            <div class="row">

              <span class="label">
                Jenis
              </span>

              <span class="value">
                ${selectedData.jenisKendaraan}
              </span>

            </div>


            <div class="row">

              <span class="label">
                Tanggal Masuk
              </span>

              <span class="value">
                ${formatTanggal(
                  selectedData.tanggalMasuk,
                )}
              </span>

            </div>


            <div class="row">

              <span class="label">
                Lokasi
              </span>

              <span class="value">
                ${selectedData.lokasi}
              </span>

            </div>


            <div class="divider"></div>


            <div class="footer">

              Tiket ini merupakan cetak ulang.

              <br />

              Simpan tiket sampai kendaraan keluar.

            </div>

          </div>

        </body>
      </html>
    `);


    printWindow.document.close();

    printWindow.focus();

    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 300);
  };


  return (
    <div className="min-h-screen bg-[#F7F8FA]">

      <Sidebar />

      <Navbar />


      <main className="ml-64 p-8">

        {/* Breadcrumb */}

        <p className="text-sm text-[#98A2B3]">

          Data Transaksi › Transaksi
          Manual

        </p>


        <h1
          className="
            mt-2
            text-2xl
            font-bold
            text-[#101828]
          "
        >

          Transaksi Manual

        </h1>



        {/* FORM CARD */}

        <section
          className="
            mt-6
            rounded-2xl
            border
            border-[#EAECF0]
            bg-white
            p-6
            shadow-[0_1px_2px_rgba(16,24,40,0.04)]
          "
        >

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <div
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                bg-[#F0F9FF]
                text-[#0EA5E9]
              "
            >

              <Printer size={19} />

            </div>


            <div>

              <h2
                className="
                  font-semibold
                  text-[#101828]
                "
              >

                Cetak Ulang Tiket

              </h2>


              <p
                className="
                  mt-1
                  text-sm
                  text-[#98A2B3]
                "
              >

                Gunakan fitur ini untuk
                mencetak ulang tiket yang
                hilang atau rusak.

              </p>

            </div>

          </div>



          <form
            onSubmit={handleSubmit}
            className="
              mt-7
              max-w-md
              space-y-5
            "
          >

            {/* NOMOR KENDARAAN */}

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

                Nomor Kendaraan

              </label>


              <div className="relative">

                <Car
                  size={17}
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
                  value={nomorKendaraan}
                  onChange={(event) =>
                    setNomorKendaraan(
                      event.target.value,
                    )
                  }
                  placeholder="B 1234 ABC"
                  required
                  className="
                    w-full
                    rounded-xl
                    border
                    border-[#D0D5DD]
                    py-3
                    pl-10
                    pr-3
                    text-sm
                    uppercase
                    text-[#344054]
                    outline-none
                    placeholder:text-[#98A2B3]
                    focus:border-[#0EA5E9]
                    focus:ring-2
                    focus:ring-[#0EA5E9]/10
                  "
                />

              </div>

            </div>



            {/* TANGGAL MASUK */}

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

                Tanggal Masuk

              </label>


              <input
                type="date"
                value={tanggalMasuk}
                onChange={(event) =>
                  setTanggalMasuk(
                    event.target.value,
                  )
                }
                required
                className="
                  w-full
                  rounded-xl
                  border
                  border-[#D0D5DD]
                  px-3
                  py-3
                  text-sm
                  text-[#344054]
                  outline-none
                  focus:border-[#0EA5E9]
                  focus:ring-2
                  focus:ring-[#0EA5E9]/10
                "
              />

            </div>



            {/* BUTTON */}

            <button
              type="submit"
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
              "
            >

              <Search size={16} />

              Cari Tiket

            </button>

          </form>

        </section>

      </main>



      {/* MODAL HASIL */}

      {isTicketOpen &&
        selectedData && (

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
                w-full
                max-w-lg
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

                  <h2
                    className="
                      text-lg
                      font-semibold
                      text-[#101828]
                    "
                  >

                    Data Tiket Ditemukan

                  </h2>


                  <p
                    className="
                      mt-1
                      text-sm
                      text-[#98A2B3]
                    "
                  >

                    Periksa data sebelum
                    mencetak ulang tiket.

                  </p>

                </div>


                <button
                  type="button"
                  onClick={() =>
                    setIsTicketOpen(
                      false,
                    )
                  }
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



              {/* DATA */}

              <div
                className="
                  space-y-4
                  px-6
                  py-6
                "
              >

                <div
                  className="
                    rounded-xl
                    bg-[#F0F9FF]
                    p-4
                    text-center
                  "
                >

                  <p
                    className="
                      text-xs
                      text-[#667085]
                    "
                  >

                    Nomor Kendaraan

                  </p>


                  <p
                    className="
                      mt-1
                      text-2xl
                      font-bold
                      text-[#026AA2]
                    "
                  >

                    {
                      selectedData.nomorKendaraan
                    }

                  </p>

                </div>


                {[
                  [
                    "No Tiket",
                    selectedData.nomorTiket,
                  ],

                  [
                    "Kode Transaksi",
                    selectedData.kodeTransaksi,
                  ],

                  [
                    "Jenis Kendaraan",
                    selectedData.jenisKendaraan,
                  ],

                  [
                    "Tanggal Masuk",
                    formatTanggal(
                      selectedData.tanggalMasuk,
                    ),
                  ],

                  [
                    "Lokasi",
                    selectedData.lokasi,
                  ],

                ].map(
                  ([label, value]) => (

                    <div
                      key={label}
                      className="
                        flex
                        items-center
                        justify-between
                        gap-6
                      "
                    >

                      <span
                        className="
                          text-sm
                          text-[#667085]
                        "
                      >

                        {label}

                      </span>


                      <span
                        className="
                          text-right
                          text-sm
                          font-medium
                          text-[#344054]
                        "
                      >

                        {value}

                      </span>

                    </div>

                  ),
                )}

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
                    setIsTicketOpen(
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
                    transition
                    hover:bg-[#F9FAFB]
                  "
                >

                  Batal

                </button>


                <button
                  type="button"
                  onClick={
                    handlePrintTicket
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

                  <Printer size={16} />

                  Cetak Tiket

                </button>

              </div>

            </div>

          </div>

        )}

    </div>
  );
}