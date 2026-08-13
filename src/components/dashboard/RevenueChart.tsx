import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";


type RevenueChartProps = {
  selectedMonth: string;
};


const revenueData = {
  "2026-06": [
    {
      date: "01 Jun",
      income: 2500000,
    },
    {
      date: "02 Jun",
      income: 1800000,
    },
    {
      date: "03 Jun",
      income: 3200000,
    },
    {
      date: "04 Jun",
      income: 2750000,
    },
    {
      date: "05 Jun",
      income: 3900000,
    },
    {
      date: "06 Jun",
      income: 4400000,
    },
    {
      date: "07 Jun",
      income: 3500000,
    },
    {
      date: "08 Jun",
      income: 4700000,
    },
    {
      date: "09 Jun",
      income: 3100000,
    },
  ],

  "2026-07": [
    {
      date: "01 Jul",
      income: 3000000,
    },
    {
      date: "02 Jul",
      income: 3400000,
    },
    {
      date: "03 Jul",
      income: 2900000,
    },
    {
      date: "04 Jul",
      income: 4200000,
    },
    {
      date: "05 Jul",
      income: 3800000,
    },
    {
      date: "06 Jul",
      income: 5100000,
    },
    {
      date: "07 Jul",
      income: 4600000,
    },
  ],

  "2026-08": [
    {
      date: "01 Agu",
      income: 3500000,
    },
    {
      date: "02 Agu",
      income: 3900000,
    },
    {
      date: "03 Agu",
      income: 3600000,
    },
    {
      date: "04 Agu",
      income: 4800000,
    },
    {
      date: "05 Agu",
      income: 5200000,
    },
  ],
};


const monthLabels: Record<
  string,
  string
> = {
  "2026-06": "Juni 2026",
  "2026-07": "Juli 2026",
  "2026-08": "Agustus 2026  ",
};


export default function RevenueChart({
  selectedMonth,
}: RevenueChartProps) {
  const data =
    revenueData[
      selectedMonth as keyof typeof revenueData
    ] ?? [];

  return (
    <div
      className="
        rounded-2xl
        border
        border-[#EAECF0]
        bg-white
        p-6
      "
    >
      <h2 className="font-semibold text-[#101828]">
        Grafik Pendapatan Semua Lokasi
      </h2>

      <p className="mb-5 mt-1 text-sm text-[#98A2B3]">
        {monthLabels[selectedMonth] ??
          selectedMonth}
      </p>


      {data.length > 0 ? (
        <div className="h-[320px]">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <AreaChart data={data}>
              <defs>
                <linearGradient
                  id="incomeFill"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#2563EB"
                    stopOpacity={0.25}
                  />

                  <stop
                    offset="95%"
                    stopColor="#2563EB"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>


              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis dataKey="date" />

              <YAxis />

              <Tooltip
                formatter={(value) => [
                  `Rp ${Number(
                    value,
                  ).toLocaleString(
                    "id-ID",
                  )}`,
                  "Pendapatan",
                ]}
              />


              <Area
                type="monotone"
                dataKey="income"
                name="Pendapatan"
                stroke="#2563EB"
                fill="url(#incomeFill)"
                strokeWidth={3}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div
          className="
            flex
            h-[320px]
            items-center
            justify-center
            text-sm
            text-[#98A2B3]
          "
        >
          Belum ada data pendapatan
          pada bulan ini.
        </div>
      )}
    </div>
  );
}