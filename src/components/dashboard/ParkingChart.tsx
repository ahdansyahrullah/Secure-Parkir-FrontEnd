import {
  useMemo,
  useState,
} from "react";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";


type ParkingChartProps = {
  selectedMonth: string;
};


type DirectionMode =
  | "masuk"
  | "keluar";


type ParkingDataItem = {
  date: string;

  motorIn: number;
  motorOut: number;

  mobilIn: number;
  mobilOut: number;

  valetIn: number;
  valetOut: number;
};


const parkingData: Record<
  string,
  ParkingDataItem[]
> = {
  "2026-06": [
    {
      date: "01 Jun",
      motorIn: 120,
      motorOut: 105,
      mobilIn: 80,
      mobilOut: 72,
      valetIn: 15,
      valetOut: 12,
    },
    {
      date: "02 Jun",
      motorIn: 100,
      motorOut: 92,
      mobilIn: 70,
      mobilOut: 64,
      valetIn: 12,
      valetOut: 10,
    },
    {
      date: "03 Jun",
      motorIn: 145,
      motorOut: 130,
      mobilIn: 110,
      mobilOut: 101,
      valetIn: 20,
      valetOut: 17,
    },
    {
      date: "04 Jun",
      motorIn: 130,
      motorOut: 118,
      mobilIn: 95,
      mobilOut: 88,
      valetIn: 18,
      valetOut: 16,
    },
    {
      date: "05 Jun",
      motorIn: 160,
      motorOut: 148,
      mobilIn: 130,
      mobilOut: 119,
      valetIn: 22,
      valetOut: 19,
    },
    {
      date: "06 Jun",
      motorIn: 175,
      motorOut: 162,
      mobilIn: 140,
      mobilOut: 129,
      valetIn: 25,
      valetOut: 22,
    },
    {
      date: "07 Jun",
      motorIn: 160,
      motorOut: 149,
      mobilIn: 120,
      mobilOut: 110,
      valetIn: 18,
      valetOut: 16,
    },
    {
      date: "08 Jun",
      motorIn: 190,
      motorOut: 176,
      mobilIn: 150,
      mobilOut: 137,
      valetIn: 28,
      valetOut: 24,
    },
    {
      date: "09 Jun",
      motorIn: 145,
      motorOut: 132,
      mobilIn: 110,
      mobilOut: 101,
      valetIn: 15,
      valetOut: 13,
    },
  ],

  "2026-07": [
    {
      date: "01 Jul",
      motorIn: 130,
      motorOut: 118,
      mobilIn: 90,
      mobilOut: 82,
      valetIn: 18,
      valetOut: 15,
    },
    {
      date: "02 Jul",
      motorIn: 140,
      motorOut: 127,
      mobilIn: 105,
      mobilOut: 96,
      valetIn: 20,
      valetOut: 17,
    },
    {
      date: "03 Jul",
      motorIn: 155,
      motorOut: 142,
      mobilIn: 100,
      mobilOut: 92,
      valetIn: 17,
      valetOut: 14,
    },
    {
      date: "04 Jul",
      motorIn: 170,
      motorOut: 156,
      mobilIn: 125,
      mobilOut: 113,
      valetIn: 22,
      valetOut: 19,
    },
    {
      date: "05 Jul",
      motorIn: 180,
      motorOut: 166,
      mobilIn: 140,
      mobilOut: 128,
      valetIn: 25,
      valetOut: 22,
    },
    {
      date: "06 Jul",
      motorIn: 165,
      motorOut: 151,
      mobilIn: 130,
      mobilOut: 119,
      valetIn: 20,
      valetOut: 17,
    },
    {
      date: "07 Jul",
      motorIn: 195,
      motorOut: 181,
      mobilIn: 155,
      mobilOut: 141,
      valetIn: 30,
      valetOut: 26,
    },
  ],

  "2026-08": [
    {
      date: "01 Agu",
      motorIn: 150,
      motorOut: 136,
      mobilIn: 100,
      mobilOut: 91,
      valetIn: 20,
      valetOut: 17,
    },
    {
      date: "02 Agu",
      motorIn: 170,
      motorOut: 155,
      mobilIn: 120,
      mobilOut: 109,
      valetIn: 22,
      valetOut: 19,
    },
    {
      date: "03 Agu",
      motorIn: 160,
      motorOut: 146,
      mobilIn: 110,
      mobilOut: 101,
      valetIn: 21,
      valetOut: 18,
    },
    {
      date: "04 Agu",
      motorIn: 190,
      motorOut: 174,
      mobilIn: 145,
      mobilOut: 132,
      valetIn: 27,
      valetOut: 23,
    },
    {
      date: "05 Agu",
      motorIn: 205,
      motorOut: 188,
      mobilIn: 160,
      mobilOut: 146,
      valetIn: 30,
      valetOut: 26,
    },
  ],
};


const monthLabels: Record<
  string,
  string
> = {
  "2026-06": "Juni 2026",
  "2026-07": "Juli 2026",
  "2026-08": "Agustus 2026",
};


const chartColors = {
  masuk: {
    motor: "#0EA5E9",
    mobil: "#10B981",
    valet: "#F59E0B",

    motorFill: "#0EA5E9",
    mobilFill: "#10B981",
  },

  keluar: {
    motor: "#2563EB",
    mobil: "#059669",
    valet: "#D97706",

    motorFill: "#2563EB",
    mobilFill: "#059669",
  },
};


export default function ParkingChart({
  selectedMonth,
}: ParkingChartProps) {
  const [
    directionMode,
    setDirectionMode,
  ] = useState<DirectionMode>("masuk");


  const rawData =
    parkingData[selectedMonth] ?? [];


  const chartData = useMemo(
    () =>
      rawData.map((item) => ({
        date: item.date,

        motor:
          directionMode === "masuk"
            ? item.motorIn
            : item.motorOut,

        mobil:
          directionMode === "masuk"
            ? item.mobilIn
            : item.mobilOut,

        valet:
          directionMode === "masuk"
            ? item.valetIn
            : item.valetOut,
      })),
    [
      rawData,
      directionMode,
    ],
  );


  const activeColors =
    chartColors[directionMode];


  return (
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
      {/* =========================
          HEADER
      ========================= */}

      <div
        className="
          flex
          items-start
          justify-between
          gap-4
        "
      >
        <div>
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
                font-semibold
                text-[#101828]
              "
            >
              Grafik Kunjungan Kendaraan
            </h2>


            {/* BADGE MODE */}

            <span
              className={`
                inline-flex
                rounded-full
                px-2.5
                py-1
                text-[10px]
                font-semibold
                ${
                  directionMode ===
                  "masuk"
                    ? "bg-[#ECFDF3] text-[#027A48]"
                    : "bg-[#EFF8FF] text-[#175CD3]"
                }
              `}
            >
              {directionMode ===
              "masuk"
                ? "MASUK"
                : "KELUAR"}
            </span>
          </div>


          <p
            className="
              mt-1
              text-sm
              text-[#98A2B3]
            "
          >
            {monthLabels[
              selectedMonth
            ] ?? selectedMonth}
            {" · "}
            Kendaraan{" "}
            {directionMode ===
            "masuk"
              ? "Masuk"
              : "Keluar"}
          </p>
        </div>



        {/* =========================
            TOGGLE
        ========================= */}

        <div
          className="
            flex
            shrink-0
            items-center
            rounded-lg
            bg-[#F2F4F7]
            p-1
          "
        >
          <button
            type="button"
            onClick={() =>
              setDirectionMode(
                "masuk",
              )
            }
            className={`
              rounded-md
              px-4
              py-1.5
              text-xs
              font-medium
              transition
              ${
                directionMode ===
                "masuk"
                  ? `
                    bg-white
                    text-[#101828]
                    shadow-sm
                  `
                  : `
                    text-[#667085]
                    hover:text-[#344054]
                  `
              }
            `}
          >
            Masuk
          </button>


          <button
            type="button"
            onClick={() =>
              setDirectionMode(
                "keluar",
              )
            }
            className={`
              rounded-md
              px-4
              py-1.5
              text-xs
              font-medium
              transition
              ${
                directionMode ===
                "keluar"
                  ? `
                    bg-white
                    text-[#101828]
                    shadow-sm
                  `
                  : `
                    text-[#667085]
                    hover:text-[#344054]
                  `
              }
            `}
          >
            Keluar
          </button>
        </div>
      </div>



      {/* =========================
          CHART
      ========================= */}

      {chartData.length > 0 ? (
        <div className="mt-5 h-[320px]">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <AreaChart
              data={chartData}
              margin={{
                top: 5,
                right: 5,
                left: -10,
                bottom: 0,
              }}
            >

              {/* GRADIENT */}

              <defs>

                <linearGradient
                  id="motorGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor={
                      activeColors.motorFill
                    }
                    stopOpacity={
                      directionMode ===
                      "masuk"
                        ? 0.16
                        : 0.11
                    }
                  />

                  <stop
                    offset="95%"
                    stopColor={
                      activeColors.motorFill
                    }
                    stopOpacity={0}
                  />
                </linearGradient>


                <linearGradient
                  id="mobilGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor={
                      activeColors.mobilFill
                    }
                    stopOpacity={
                      directionMode ===
                      "masuk"
                        ? 0.13
                        : 0.09
                    }
                  />

                  <stop
                    offset="95%"
                    stopColor={
                      activeColors.mobilFill
                    }
                    stopOpacity={0}
                  />
                </linearGradient>

              </defs>



              {/* GRID */}

              <CartesianGrid
                stroke="#EAECF0"
                strokeDasharray="3 3"
                vertical
              />



              {/* X */}

              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: "#98A2B3",
                  fontSize: 11,
                }}
              />



              {/* Y */}

              <YAxis
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
                tick={{
                  fill: "#98A2B3",
                  fontSize: 11,
                }}
              />



              {/* TOOLTIP */}

              <Tooltip
                formatter={(
                  value,
                  name,
                ) => [
                  `${Number(
                    value,
                  ).toLocaleString(
                    "id-ID",
                  )} kendaraan`,
                  `${String(
                    name,
                  )} ${
                    directionMode ===
                    "masuk"
                      ? "Masuk"
                      : "Keluar"
                  }`,
                ]}
                labelStyle={{
                  fontWeight: 600,
                  color: "#101828",
                  marginBottom: "6px",
                }}
                contentStyle={{
                  borderRadius: "12px",
                  border:
                    "1px solid #EAECF0",
                  backgroundColor:
                    "#FFFFFF",
                  boxShadow:
                    "0 6px 20px rgba(16,24,40,0.08)",
                  fontSize: "12px",
                }}
              />



              {/* LEGEND */}

              <Legend
                iconType="plainline"
                formatter={(value) => (
                  <span
                    style={{
                      color:
                        "#667085",
                      fontSize:
                        "12px",
                    }}
                  >
                    {value}
                  </span>
                )}
                wrapperStyle={{
                  paddingTop: "15px",
                }}
              />



              {/* =========================
                  MOTOR
              ========================= */}

              <Area
                type="monotone"
                dataKey="motor"
                name="Motor"
                stroke={
                  activeColors.motor
                }
                strokeWidth={2.7}
                fill="url(#motorGradient)"
                dot={false}
                activeDot={{
                  r: 4,
                  strokeWidth: 2,
                  fill: "#FFFFFF",
                  stroke:
                    activeColors.motor,
                }}
              />



              {/* =========================
                  MOBIL
              ========================= */}

              <Area
                type="monotone"
                dataKey="mobil"
                name="Mobil"
                stroke={
                  activeColors.mobil
                }
                strokeWidth={2.7}
                fill="url(#mobilGradient)"
                dot={false}
                activeDot={{
                  r: 4,
                  strokeWidth: 2,
                  fill: "#FFFFFF",
                  stroke:
                    activeColors.mobil,
                }}
              />



              {/* =========================
                  VALET
              ========================= */}

              <Area
                type="monotone"
                dataKey="valet"
                name="Valet"
                stroke={
                  activeColors.valet
                }
                strokeWidth={2.7}
                fill="transparent"
                dot={false}
                activeDot={{
                  r: 4,
                  strokeWidth: 2,
                  fill: "#FFFFFF",
                  stroke:
                    activeColors.valet,
                }}
              />

            </AreaChart>
          </ResponsiveContainer>

        </div>
      ) : (

        <div
          className="
            mt-5
            flex
            h-[320px]
            items-center
            justify-center
            rounded-xl
            bg-[#F9FAFB]
            text-sm
            text-[#98A2B3]
          "
        >
          Belum ada data kendaraan
          pada periode ini.
        </div>

      )}
    </div>
  );
}