import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "../pages/auth/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import TarifKendaraan from "../pages/manajemen-data/TarifKendaraan";
import KelasKendaraan from "../pages/manajemen-data/KelasKendaraan";
import CheckInOut from "../pages/manajemen-data/CheckInOut";
import LevelUser from "../pages/manajemen-data/LevelUser" ;
import DataMember from "../pages/manajemen-data/DataMember";
import DataLokasi from "../pages/manajemen-data/DataLokasi";
import DataGroupMember from "../pages/manajemen-data/DataGroupMember";
import DataMasterKartu from "../pages/manajemen-data/DataMasterKartu";
import DataShift from "../pages/manajemen-data/DataShift";
import DataUserKasir from "../pages/manajemen-data/DataUserKasir";
import DataAbodemen from "../pages/manajemen-data/DataAbodemen";
import DataAdministrator from "../pages/manajemen-data/DataAdministrator";
import PelangganOnline from "../pages/manajemen-data/PelangganOnline";
import VoucherParkir from "../pages/manajemen-data/VoucherParkir";
import DataTenant from "../pages/manajemen-data/DataTenant";
import PendapatanLainnya from "../pages/Data Transaksi/PendapatanLainnya";
import PembayaranOnline from "../pages/Data Transaksi/PembayaranOnline";
import DataStokKartu from "../pages/Data Transaksi/DataStockKartu";
import DataKendaraan from "../pages/Data Transaksi/DataKendaraan";
import HistoryLogin from "../pages/Data Transaksi/HistoryLogin";
import TransaksiManual from "../pages/Data Transaksi/TransaksiManual";
import DataTiketGantung from "../pages/Data Transaksi/DataTiketGantung";
import LaporanPendapatan from "../pages/Laporan/LaporanPendapatan";
import RekapKendaraan from "../pages/Laporan/RekapKendaraan";
import ParkirByPeriode from "../pages/Laporan/ParkirByPriode";
import RekapPembayaran from "../pages/Laporan/RekapPembayaran";
import LaporanCheckInOut from "../pages/Laporan/LaporanCheckinOut";
import ParkirByLokasi from "../pages/Laporan/ParkirByLokasi";
import DetailDataParkir from "../pages/Laporan/DetailDataParkir";
import LaporanPerShift from "../pages/Laporan/LaporanPerShift";
import AnalisisLamaParkir from "../pages/Laporan/AnalisisLamaParkir";
import AktivitasGate from "../pages/Laporan/AktivitasGate";
import Galeri from "../pages/Media/Galeri";
import Video from "../pages/Media/Video";
import Slideshow from "../pages/Media/Slideshow";
import Setting from "../pages/Setting/Setting";
import DetailPerusahaan from "../pages/Setting/DetailPerusahaan";


export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/manajemen-data/tarif-kendaraan"
          element={<TarifKendaraan />}
        />

        <Route
          path="/manajemen-data/kelas-kendaraan"
          element={<KelasKendaraan />}
        />

        <Route
          path="/manajemen-data/check-in-out"
          element={<CheckInOut />}
        />

        <Route
          path="/manajemen-data/level-user"
          element={<LevelUser />}
        />

        <Route
          path="/manajemen-data/data-member"
          element={<DataMember />}
        />

        <Route
          path="/manajemen-data/data-lokasi"
          element={<DataLokasi />}
        />

        <Route
          path="/manajemen-data/data-group-member"
          element={<DataGroupMember />}
        />

        <Route
          path="/manajemen-data/data-master-kartu"
          element={<DataMasterKartu />}
        />

        <Route
          path="/manajemen-data/data-shift"
          element={<DataShift />}
        />

        <Route
          path="/manajemen-data/data-user-kasir"
          element={<DataUserKasir />}
        />

        <Route
          path="/manajemen-data/data-abodemen"
          element={<DataAbodemen />}
        />

        <Route
          path="/manajemen-data/data-administrator"
          element={<DataAdministrator/>}
        />

        <Route
          path="/manajemen-data/pelanggan-online"
          element={<PelangganOnline/>}
        />

        <Route
          path="/manajemen-data/voucher-parkir"
          element={<VoucherParkir/>}
        />

        <Route
          path="/manajemen-data/data-tenant"
          element={<DataTenant/>}
        />

        <Route
          path="/data-transaksi/pendapatan-lainnya"
          element={<PendapatanLainnya />}
        />

        <Route
          path="/data-transaksi/pembayaran-online"
          element={<PembayaranOnline />}
        />

        <Route
          path="/data-transaksi/data-stok-kartu"
          element={<DataStokKartu />}
        />

         <Route
          path="/data-transaksi/data-kendaraan"
          element={<DataKendaraan />}
        />

        <Route
          path="/data-transaksi/history-login"
          element={<HistoryLogin />}
        />

        <Route
          path="/data-transaksi/transaksi-manual"
          element={<TransaksiManual />}
        />

         <Route
          path="/data-transaksi/data-tiket-gantung"
          element={<DataTiketGantung />}
        />

        <Route
         path="/laporan/pendapatan"
         element={<LaporanPendapatan />}
         />

         <Route
         path="/laporan/rekap-kendaraan"
         element={<RekapKendaraan />}
         />

         <Route
         path="/laporan/parkir-by-periode"
         element={<ParkirByPeriode />}
         />

         <Route
         path="/laporan/rekap-pembayaran"
         element={<RekapPembayaran />}
         />

         <Route
         path="/laporan/checkin-out"
         element={<LaporanCheckInOut />}
         />

         <Route
         path="/laporan/parkir-by-lokasi"
         element={<ParkirByLokasi />}
         />

         <Route
         path="/laporan/detail-data-parkir"
         element={<DetailDataParkir />}
         />

         <Route
         path="/laporan/per-shift"
         element={<LaporanPerShift />}
         />

         <Route
         path="/laporan/analisis-lama-parkir"
         element={<AnalisisLamaParkir />}
         />

         <Route
         path="/laporan/aktivitas-gate"
         element={<AktivitasGate />}
         />

         <Route
         path="/Media/galeri"
         element={<Galeri />}
         />

         <Route
         path="/Media/video"
         element={<Video />}
         />

         <Route
         path="/Media/slideshow"
         element={<Slideshow />}
         />

        <Route
          path="/setting/informasi-halaman"
          element={<Setting />}
        />

        <Route
          path="/setting/detail-perusahaan"
          element={<DetailPerusahaan />}
        />

      </Routes>
    </BrowserRouter>
  );
}