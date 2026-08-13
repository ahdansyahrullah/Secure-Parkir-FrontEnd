import {
  useEffect,
  useState,
} from "react";

import {
  NavLink,
  useLocation,
} from "react-router-dom";

import {
  BarChart3,
  ChevronDown,
  Database,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Settings,
} from "lucide-react";


/* =====================================================
   MENU MANAJEMEN DATA
===================================================== */

const managementMenus = [
  {
    name: "Tarif Kendaraan",
    path: "/manajemen-data/tarif-kendaraan",
  },
  {
    name: "Kelas Kendaraan",
    path: "/manajemen-data/kelas-kendaraan",
  },
  {
    name: "Check In & Check Out",
    path: "/manajemen-data/check-in-out",
  },
  {
    name: "Level User",
    path: "/manajemen-data/level-user",
  },
  {
    name: "Data Member",
    path: "/manajemen-data/data-member",
  },
  {
    name: "Data Group Member",
    path: "/manajemen-data/data-group-member",
  },
  {
    name: "Data Master Kartu",
    path: "/manajemen-data/data-master-kartu",
  },
  {
    name: "Data Lokasi",
    path: "/manajemen-data/data-lokasi",
  },
  {
    name: "Data Shift",
    path: "/manajemen-data/data-shift",
  },
  {
    name: "Data User Kasir",
    path: "/manajemen-data/data-user-kasir",
  },
  {
    name: "Data Abodemen",
    path: "/manajemen-data/data-abodemen",
  },
  {
    name: "Data Administrator",
    path: "/manajemen-data/data-administrator",
  },
  {
    name: "Pelanggan Online",
    path: "/manajemen-data/pelanggan-online",
  },
  {
    name: "Voucher Parkir",
    path: "/manajemen-data/voucher-parkir",
  },
  {
    name: "Data Tenant",
    path: "/manajemen-data/data-tenant",
  },
];


/* =====================================================
   MENU DATA TRANSAKSI
===================================================== */

const transactionMenus = [
  {
    name: "Pendapatan Lainnya",
    path: "/data-transaksi/pendapatan-lainnya",
  },
  {
    name: "Pembayaran Online",
    path: "/data-transaksi/pembayaran-online",
  },
  {
    name: "Data Stok Kartu",
    path: "/data-transaksi/data-stok-kartu",
  },
  {
    name: "Data Kendaraan",
    path: "/data-transaksi/data-kendaraan",
  },
  {
    name: "History Login",
    path: "/data-transaksi/history-login",
  },
  {
    name: "Transaksi Manual",
    path: "/data-transaksi/transaksi-manual",
  },
  {
    name: "Data Tiket Gantung",
    path: "/data-transaksi/data-tiket-gantung",
  },
];


/* =====================================================
   MENU LAPORAN
===================================================== */

const reportMenus = [
  {
    name: "Laporan Pendapatan",
    path: "/laporan/pendapatan",
  },
  {
    name: "Rekap Kendaraan",
    path: "/laporan/rekap-kendaraan",
  },
  {
    name: "Parkir By Periode",
    path: "/laporan/parkir-by-periode",
  },
  {
    name: "Rekap Pembayaran",
    path: "/laporan/rekap-pembayaran",
  },
  {
    name: "Check In & Check Out",
    path: "/laporan/check-in-out",
  },
  {
    name: "Parkir By Lokasi",
    path: "/laporan/parkir-by-lokasi",
  },
  {
    name: "Detail Data Parkir",
    path: "/laporan/detail-data-parkir",
  },
  {
    name: "Laporan Per Shift",
    path: "/laporan/per-shift",
  },
  {
    name: "Analisis Lama Parkir",
    path: "/laporan/analisis-lama-parkir",
  },
  {
    name: "Aktivitas Gate",
    path: "/laporan/aktivitas-gate",
  },
];


/* =====================================================
   MENU MEDIA
===================================================== */

const mediaMenus = [
  {
    name: "Galeri",
    path: "/media/galeri",
  },
  {
    name: "Video",
    path: "/media/video",
  },
  {
    name: "Slideshow",
    path: "/media/slideshow",
  },
];


/* =====================================================
   SETTING MEDIA
===================================================== */

const settingMenus = [
  {
    name: "Informasi Halaman",
    path: "/setting/informasi-halaman",
  },
  {
    name: "Detail Perusahaan",
    path: "/setting/detail-perusahaan",
  },
];


/* =====================================================
   COMPONENT
===================================================== */

export default function Sidebar() {
  const location =
    useLocation();


  /* =====================================================
     ROUTE AKTIF
  ===================================================== */

  const isManagementRoute =
    location.pathname.startsWith(
      "/manajemen-data",
    );


  const isTransactionRoute =
    location.pathname.startsWith(
      "/data-transaksi",
    );


  const isReportRoute =
    location.pathname.startsWith(
      "/laporan",
    );


  const isMediaRoute =
    location.pathname.startsWith(
      "/media",
    );

    const isSettingRoute =
  location.pathname.startsWith(
    "/setting",
  );


  /* =====================================================
     STATE DROPDOWN

     Semua dropdown dibuat independen.
     Jadi bisa terbuka bersamaan.
  ===================================================== */

  const [
    isManagementOpen,
    setIsManagementOpen,
  ] = useState(
    isManagementRoute,
  );


  const [
    isTransactionOpen,
    setIsTransactionOpen,
  ] = useState(
    isTransactionRoute,
  );


  const [
    isReportOpen,
    setIsReportOpen,
  ] = useState(
    isReportRoute,
  );


  const [
    isMediaOpen,
    setIsMediaOpen,
  ] = useState(
    isMediaRoute,
  );

  const [
  isSettingOpen,
  setIsSettingOpen,
] = useState(
  isSettingRoute,
);


  /* =====================================================
     AUTO OPEN BERDASARKAN ROUTE
  ===================================================== */

  useEffect(() => {
    if (
      isManagementRoute
    ) {
      setIsManagementOpen(
        true,
      );
    }


    if (
      isTransactionRoute
    ) {
      setIsTransactionOpen(
        true,
      );
    }


    if (
      isReportRoute
    ) {
      setIsReportOpen(
        true,
      );
    }


    if (
      isMediaRoute
    ) {
      setIsMediaOpen(
        true,
      );
    }

    if (
  isSettingRoute
) {
  setIsSettingOpen(
    true,
  );
}
  }, [
    isManagementRoute,
    isTransactionRoute,
    isReportRoute,
    isMediaRoute,
    isSettingRoute,
  ]);


  /* =====================================================
     TOGGLE
  ===================================================== */

  const handleManagementToggle =
    () => {
      setIsManagementOpen(
        (previous) =>
          !previous,
      );
    };


  const handleTransactionToggle =
    () => {
      setIsTransactionOpen(
        (previous) =>
          !previous,
      );
    };


  const handleReportToggle =
    () => {
      setIsReportOpen(
        (previous) =>
          !previous,
      );
    };


  const handleMediaToggle =
    () => {
      setIsMediaOpen(
        (previous) =>
          !previous,
      );
    };

    const handleSettingToggle =
  () => {
    setIsSettingOpen(
      (previous) =>
        !previous,
    );
  };


  /* =====================================================
     JSX
  ===================================================== */

  return (
    <aside
      className="
        fixed
        left-0
        top-0
        z-40
        flex
        h-screen
        w-64
        flex-col
        bg-[#0B1018]
        text-white
      "
    >

      {/* =================================================
          LOGO
      ================================================= */}

      <div
        className="
          flex
          h-20
          shrink-0
          items-center
          gap-3
          border-b
          border-[#202938]
          px-6
        "
      >

        <div
          className="
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-lg
            bg-[#0EA5E9]
            font-bold
            text-white
          "
        >
          P
        </div>


        <div>

          <h2 className="font-bold">
            PPS
          </h2>


          <p className="text-xs text-[#98A2B3]">
            Administrator
          </p>

        </div>

      </div>



      {/* =================================================
          NAVIGATION
      ================================================= */}

      <nav
        className="
          min-h-0
          flex-1
          overflow-y-auto
          px-3
          pb-6
        "
      >

        <p
          className="
            mb-3
            mt-6
            px-2
            text-[11px]
            font-medium
            uppercase
            tracking-wide
            text-[#667085]
          "
        >
          Menu Utama
        </p>



        {/* =================================================
            DASHBOARD
        ================================================= */}

        <NavLink
          to="/dashboard"
          className={({
            isActive,
          }) =>
            `
              flex
              items-center
              gap-3
              rounded-lg
              px-4
              py-3
              text-sm
              font-medium
              transition-colors
              ${
                isActive
                  ? "bg-[#0EA5E9] text-white"
                  : "text-[#D0D5DD] hover:bg-[#182230] hover:text-white"
              }
            `
          }
        >

          <LayoutDashboard
            size={18}
          />

          <span>
            Dashboard
          </span>

        </NavLink>



        {/* =================================================
            MANAJEMEN DATA
        ================================================= */}

        <button
          type="button"
          onClick={
            handleManagementToggle
          }
          className={`
            mt-2
            flex
            w-full
            items-center
            justify-between
            rounded-lg
            px-4
            py-3
            text-sm
            font-medium
            transition-colors
            ${
              isManagementRoute
                ? "bg-[#131C28] text-white"
                : "text-[#D0D5DD]"
            }
            hover:bg-[#182230]
            hover:text-white
          `}
        >

          <div className="flex items-center gap-3">

            <Database
              size={18}
            />

            <span>
              Manajemen Data
            </span>

          </div>


          <ChevronDown
            size={15}
            className={`
              shrink-0
              transition-transform
              duration-200
              ${
                isManagementOpen
                  ? "rotate-180"
                  : ""
              }
            `}
          />

        </button>


        {isManagementOpen && (

          <div
            className="
              ml-6
              mt-1
              border-l
              border-[#202938]
              pl-4
            "
          >

            {managementMenus.map(
              (menu) => (

                <NavLink
                  key={
                    menu.path
                  }
                  to={
                    menu.path
                  }
                  className={({
                    isActive,
                  }) =>
                    `
                      block
                      rounded-md
                      px-2
                      py-2.5
                      text-sm
                      transition-colors
                      ${
                        isActive
                          ? "bg-[#14263A] font-medium text-[#38BDF8]"
                          : "text-[#8FA1BA] hover:bg-[#111923] hover:text-white"
                      }
                    `
                  }
                >
                  {
                    menu.name
                  }
                </NavLink>

              ),
            )}

          </div>

        )}



        {/* =================================================
            DATA TRANSAKSI
        ================================================= */}

        <button
          type="button"
          onClick={
            handleTransactionToggle
          }
          className={`
            mt-2
            flex
            w-full
            items-center
            justify-between
            rounded-lg
            px-4
            py-3
            text-sm
            font-medium
            transition-colors
            ${
              isTransactionRoute
                ? "bg-[#131C28] text-white"
                : "text-[#D0D5DD]"
            }
            hover:bg-[#182230]
            hover:text-white
          `}
        >

          <div className="flex items-center gap-3">

            <BarChart3
              size={18}
            />

            <span>
              Data Transaksi
            </span>

          </div>


          <ChevronDown
            size={15}
            className={`
              shrink-0
              transition-transform
              duration-200
              ${
                isTransactionOpen
                  ? "rotate-180"
                  : ""
              }
            `}
          />

        </button>


        {isTransactionOpen && (

          <div
            className="
              ml-6
              mt-1
              border-l
              border-[#202938]
              pl-4
            "
          >

            {transactionMenus.map(
              (menu) => (

                <NavLink
                  key={
                    menu.path
                  }
                  to={
                    menu.path
                  }
                  className={({
                    isActive,
                  }) =>
                    `
                      block
                      rounded-md
                      px-2
                      py-2.5
                      text-sm
                      transition-colors
                      ${
                        isActive
                          ? "bg-[#14263A] font-medium text-[#38BDF8]"
                          : "text-[#8FA1BA] hover:bg-[#111923] hover:text-white"
                      }
                    `
                  }
                >
                  {
                    menu.name
                  }
                </NavLink>

              ),
            )}

          </div>

        )}



        {/* =================================================
            LAPORAN
        ================================================= */}

        <button
          type="button"
          onClick={
            handleReportToggle
          }
          className={`
            mt-2
            flex
            w-full
            items-center
            justify-between
            rounded-lg
            px-4
            py-3
            text-sm
            font-medium
            transition-colors
            ${
              isReportRoute
                ? "bg-[#131C28] text-white"
                : "text-[#D0D5DD]"
            }
            hover:bg-[#182230]
            hover:text-white
          `}
        >

          <div className="flex items-center gap-3">

            <FileText
              size={18}
            />

            <span>
              Laporan
            </span>

          </div>


          <ChevronDown
            size={15}
            className={`
              shrink-0
              transition-transform
              duration-200
              ${
                isReportOpen
                  ? "rotate-180"
                  : ""
              }
            `}
          />

        </button>


        {isReportOpen && (

          <div
            className="
              ml-6
              mt-1
              border-l
              border-[#202938]
              pl-4
            "
          >

            {reportMenus.map(
              (menu) => (

                <NavLink
                  key={
                    menu.path
                  }
                  to={
                    menu.path
                  }
                  className={({
                    isActive,
                  }) =>
                    `
                      block
                      rounded-md
                      px-2
                      py-2.5
                      text-sm
                      transition-colors
                      ${
                        isActive
                          ? "bg-[#14263A] font-medium text-[#38BDF8]"
                          : "text-[#8FA1BA] hover:bg-[#111923] hover:text-white"
                      }
                    `
                  }
                >
                  {
                    menu.name
                  }
                </NavLink>

              ),
            )}

          </div>

        )}



        {/* =================================================
            MEDIA
        ================================================= */}

        <button
          type="button"
          onClick={
            handleMediaToggle
          }
          className={`
            mt-2
            flex
            w-full
            items-center
            justify-between
            rounded-lg
            px-4
            py-3
            text-sm
            font-medium
            transition-colors
            ${
              isMediaRoute
                ? "bg-[#131C28] text-white"
                : "text-[#D0D5DD]"
            }
            hover:bg-[#182230]
            hover:text-white
          `}
        >

          <div className="flex items-center gap-3">

            <ImageIcon
              size={18}
            />

            <span>
              Media
            </span>

          </div>


          <ChevronDown
            size={15}
            className={`
              shrink-0
              transition-transform
              duration-200
              ${
                isMediaOpen
                  ? "rotate-180"
                  : ""
              }
            `}
          />

        </button>


        {isMediaOpen && (

          <div
            className="
              ml-6
              mt-1
              border-l
              border-[#202938]
              pl-4
            "
          >

            {mediaMenus.map(
              (menu) => (

                <NavLink
                  key={
                    menu.path
                  }
                  to={
                    menu.path
                  }
                  className={({
                    isActive,
                  }) =>
                    `
                      block
                      rounded-md
                      px-2
                      py-2.5
                      text-sm
                      transition-colors
                      ${
                        isActive
                          ? "bg-[#14263A] font-medium text-[#38BDF8]"
                          : "text-[#8FA1BA] hover:bg-[#111923] hover:text-white"
                      }
                    `
                  }
                >
                  {
                    menu.name
                  }
                </NavLink>

              ),
            )}

          </div>

        )}



        {/* =================================================
    SETTING
================================================= */}

<button
  type="button"
  onClick={
    handleSettingToggle
  }
  className={`
    mt-2
    flex
    w-full
    items-center
    justify-between
    rounded-lg
    px-4
    py-3
    text-sm
    font-medium
    transition-colors
    ${
      isSettingRoute
        ? "bg-[#131C28] text-white"
        : "text-[#D0D5DD]"
    }
    hover:bg-[#182230]
    hover:text-white
  `}
>

  <div className="flex items-center gap-3">

    <Settings
      size={18}
    />

    <span>
      Setting
    </span>

  </div>


  <ChevronDown
    size={15}
    className={`
      shrink-0
      transition-transform
      duration-200
      ${
        isSettingOpen
          ? "rotate-180"
          : ""
      }
    `}
  />

</button>


{/* SUBMENU SETTING */}

{isSettingOpen && (

  <div
    className="
      ml-6
      mt-1
      border-l
      border-[#202938]
      pl-4
    "
  >

    {settingMenus.map(
      (menu) => (

        <NavLink
          key={
            menu.path
          }
          to={
            menu.path
          }
          className={({
            isActive,
          }) =>
            `
              block
              rounded-md
              px-2
              py-2.5
              text-sm
              transition-colors
              ${
                isActive
                  ? "bg-[#14263A] font-medium text-[#38BDF8]"
                  : "text-[#8FA1BA] hover:bg-[#111923] hover:text-white"
              }
            `
          }
        >
          {menu.name}
        </NavLink>

      ),
    )}

  </div>

)}

      </nav>



      {/* =================================================
          LOGOUT
      ================================================= */}

      <button
        type="button"
        className="
          flex
          shrink-0
          items-center
          gap-3
          border-t
          border-[#202938]
          px-6
          py-5
          text-sm
          text-[#98A2B3]
          transition-colors
          hover:bg-[#182230]
          hover:text-white
        "
      >

        <LogOut
          size={18}
        />

        <span>
          Keluar
        </span>

      </button>

    </aside>
  );
}