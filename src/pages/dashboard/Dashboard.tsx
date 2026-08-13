import { useState } from "react";

import {
  CalendarDays,
  ChevronDown,
  Users,
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

import SummaryCard from "../../components/dashboard/SummaryCard";
import ParkingChart from "../../components/dashboard/ParkingChart";
import RevenueChart from "../../components/dashboard/RevenueChart";


type DashboardMonthlyData = {
  label: string;

  kendaraanMasuk: number;
  kendaraanKeluar: number;
  tiketGantung: number;

  totalPendapatan: string;

  pendapatanCasual: string;
  totalKendaraan: number;
  memberAktif: number;
  pendapatanMember: string;
};


const dashboardData: Record<
  string,
  DashboardMonthlyData
> = {
  "2026-06": {
    label: "Juni 2026",

    kendaraanMasuk: 247,
    kendaraanKeluar: 219,
    tiketGantung: 28,

    totalPendapatan: "Rp 3,1M",

    pendapatanCasual: "Rp 2,2M",
    totalKendaraan: 466,
    memberAktif: 82,
    pendapatanMember: "Rp 900K",
  },

  "2026-07": {
    label: "Juli 2026",

    kendaraanMasuk: 281,
    kendaraanKeluar: 254,
    tiketGantung: 27,

    totalPendapatan: "Rp 3,6M",

    pendapatanCasual: "Rp 2,5M",
    totalKendaraan: 535,
    memberAktif: 86,
    pendapatanMember: "Rp 1,1M",
  },

  "2026-08": {
    label: "Agustus 2026",

    kendaraanMasuk: 302,
    kendaraanKeluar: 276,
    tiketGantung: 26,

    totalPendapatan: "Rp 4,0M",

    pendapatanCasual: "Rp 2,8M",
    totalKendaraan: 578,
    memberAktif: 91,
    pendapatanMember: "Rp 1,2M",
  },
};


const monthOptions = Object.entries(
  dashboardData,
).map(([value, item]) => ({
  value,
  label: item.label,
}));


export default function Dashboard() {
  const [
    selectedMonth,
    setSelectedMonth,
  ] = useState("2026-06");


  const currentData =
    dashboardData[selectedMonth] ??
    dashboardData["2026-06"];


  return (
    <div className="min-h-screen bg-[#F5F7FB]">
      <Sidebar />

      <Navbar />


      <main className="ml-64 p-8">

        {/* =========================
            HEADER
        ========================= */}

        <div
          className="
            flex
            items-center
            justify-between
            gap-6
          "
        >
          <div>

            <h1
              className="
                text-3xl
                font-bold
                tracking-tight
                text-[#101828]
              "
            >
              Dashboard
            </h1>


            <p
              className="
                mt-1
                text-sm
                text-[#98A2B3]
              "
            >
              Periode {currentData.label}
              {" · "}
              Putra Perwira Sejati
            </p>

          </div>


          {/* FILTER BULAN */}

          <div className="relative">

            <div
              className="
                flex
                min-w-[190px]
                items-center
                gap-3
                rounded-xl
                border
                border-[#EAECF0]
                bg-white
                px-3
                py-2.5
                shadow-[0_1px_2px_rgba(16,24,40,0.04)]
                transition
                hover:border-[#D0D5DD]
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
                  rounded-lg
                  bg-[#F0F9FF]
                  text-[#0EA5E9]
                "
              >
                <CalendarDays size={17} />
              </div>


              <div className="flex-1">

                <p
                  className="
                    text-[10px]
                    font-medium
                    uppercase
                    tracking-wide
                    text-[#98A2B3]
                  "
                >
                  Periode
                </p>


                <p
                  className="
                    mt-0.5
                    text-sm
                    font-semibold
                    text-[#344054]
                  "
                >
                  {currentData.label}
                </p>

              </div>


              <ChevronDown
                size={16}
                className="text-[#98A2B3]"
              />

            </div>


            {/* Select transparan */}
            <select
              value={selectedMonth}
              onChange={(event) =>
                setSelectedMonth(
                  event.target.value,
                )
              }
              className="
                absolute
                inset-0
                h-full
                w-full
                cursor-pointer
                appearance-none
                opacity-0
              "
            >
              {monthOptions.map(
                (month) => (

                  <option
                    key={month.value}
                    value={month.value}
                  >
                    {month.label}
                  </option>

                ),
              )}
            </select>

          </div>

        </div>



        {/* =========================
            SUMMARY CARD
        ========================= */}

        <div
          className="
            mt-8
            grid
            grid-cols-4
            gap-5
          "
        >

          <SummaryCard
            title="KENDARAAN MASUK"
            value={String(
              currentData.kendaraanMasuk,
            )}
            type="in"
          />


          <SummaryCard
            title="KENDARAAN KELUAR"
            value={String(
              currentData.kendaraanKeluar,
            )}
            type="out"
          />


          <SummaryCard
            title="TIKET GANTUNG"
            value={String(
              currentData.tiketGantung,
            )}
            type="ticket"
          />


          <SummaryCard
            title="TOTAL PENDAPATAN"
            value={
              currentData.totalPendapatan
            }
            type="money"
          />

        </div>



        {/* =========================
            CONTENT ROW
        ========================= */}

        <div
          className="
            mt-6
            grid
            grid-cols-3
            gap-6
          "
        >

          {/* GRAFIK KUNJUNGAN */}

          <div className="col-span-2">

            <ParkingChart
              selectedMonth={
                selectedMonth
              }
            />

          </div>



          {/* =========================
              INFO LOKASI
          ========================= */}

          <div
            className="
              rounded-2xl
              border
              border-[#EAECF0]
              bg-white
              p-6
              shadow-[0_1px_2px_rgba(16,24,40,0.04)]
            "
          >

            <div>

              <h2
                className="
                  font-semibold
                  text-[#101828]
                "
              >
                Putra Perwira Sejati
              </h2>


              <p
                className="
                  mt-1
                  text-sm
                  text-[#98A2B3]
                "
              >
                {currentData.label}
              </p>

            </div>



            <div
              className="
                mt-5
                grid
                grid-cols-2
                gap-3
              "
            >

              {/* Pendapatan Casual */}

              <div
                className="
                  rounded-xl
                  bg-[#EFF8FF]
                  p-4
                "
              >

                <p
                  className="
                    text-[10px]
                    font-medium
                    text-[#026AA2]
                  "
                >
                  PENDAPATAN CASUAL
                </p>


                <p
                  className="
                    mt-2
                    text-lg
                    font-bold
                    text-[#026AA2]
                  "
                >
                  {
                    currentData.pendapatanCasual
                  }
                </p>

              </div>



              {/* Total Kendaraan */}

              <div
                className="
                  rounded-xl
                  bg-[#F9FAFB]
                  p-4
                "
              >

                <p
                  className="
                    text-[10px]
                    font-medium
                    text-[#475467]
                  "
                >
                  TOTAL KENDARAAN
                </p>


                <p
                  className="
                    mt-2
                    text-lg
                    font-bold
                    text-[#101828]
                  "
                >
                  {
                    currentData.totalKendaraan
                  }
                </p>

              </div>



              {/* Member Aktif */}

              <div
                className="
                  rounded-xl
                  bg-[#ECFDF3]
                  p-4
                "
              >

                <p
                  className="
                    text-[10px]
                    font-medium
                    text-[#027A48]
                  "
                >
                  MEMBER AKTIF
                </p>


                <p
                  className="
                    mt-2
                    text-lg
                    font-bold
                    text-[#027A48]
                  "
                >
                  {
                    currentData.memberAktif
                  }
                </p>

              </div>



              {/* Pendapatan Member */}

              <div
                className="
                  rounded-xl
                  bg-[#F4F3FF]
                  p-4
                "
              >

                <p
                  className="
                    text-[10px]
                    font-medium
                    text-[#5925DC]
                  "
                >
                  PEND. MEMBER
                </p>


                <p
                  className="
                    mt-2
                    text-lg
                    font-bold
                    text-[#5925DC]
                  "
                >
                  {
                    currentData.pendapatanMember
                  }
                </p>

              </div>

            </div>



            {/* MEMBER INFO */}

            <div
              className="
                mt-4
                flex
                items-center
                gap-2
                border-t
                border-[#EAECF0]
                pt-4
              "
            >

              <Users
                size={17}
                className="text-[#98A2B3]"
              />


              <p
                className="
                  text-sm
                  text-[#667085]
                "
              >
                {currentData.memberAktif}{" "}
                member aktif terdaftar
              </p>

            </div>

          </div>

        </div>



        {/* =========================
            GRAFIK PENDAPATAN
        ========================= */}

        <div className="mt-6">

          <RevenueChart
            selectedMonth={
              selectedMonth
            }
          />

        </div>

      </main>

    </div>
  );
}