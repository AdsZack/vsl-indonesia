// Aturan progres. Fungsi murni tanpa akses penyimpanan.

export type Riwayat = {
  huruf: string;
  akurasi: number;
  waktu: number; // milidetik
};

export type Progres = {
  dikuasai: string[];
  xp: number;
  streak: number;
  hariTerakhir: string | null; // YYYY-MM-DD, waktu lokal
  riwayat: Riwayat[]; // terbaru di depan
};

export const XP_PER_SOAL = 10;
const MAKS_RIWAYAT = 10;

export const progresAwal: Progres = {
  dikuasai: [],
  xp: 0,
  streak: 0,
  hariTerakhir: null,
  riwayat: [],
};

export function kunciHari(waktu: Date) {
  const bulan = String(waktu.getMonth() + 1).padStart(2, "0");
  const tanggal = String(waktu.getDate()).padStart(2, "0");
  return `${waktu.getFullYear()}-${bulan}-${tanggal}`;
}

function kemarin(waktu: Date) {
  return new Date(waktu.getFullYear(), waktu.getMonth(), waktu.getDate() - 1);
}

// Streak hangus kalau sehari penuh terlewat.
export function streakAktif(progres: Progres, sekarang = new Date()) {
  const masihJalan =
    progres.hariTerakhir === kunciHari(sekarang) ||
    progres.hariTerakhir === kunciHari(kemarin(sekarang));
  return masihJalan ? progres.streak : 0;
}

export function tambahHasil(
  progres: Progres,
  huruf: string,
  akurasi: number,
  sekarang = new Date(),
): Progres {
  const hariIni = kunciHari(sekarang);
  const streak =
    progres.hariTerakhir === hariIni
      ? progres.streak
      : streakAktif(progres, sekarang) + 1;

  return {
    dikuasai: progres.dikuasai.includes(huruf)
      ? progres.dikuasai
      : [...progres.dikuasai, huruf],
    xp: progres.xp + XP_PER_SOAL,
    streak,
    hariTerakhir: hariIni,
    riwayat: [
      { huruf, akurasi, waktu: sekarang.getTime() },
      ...progres.riwayat,
    ].slice(0, MAKS_RIWAYAT),
  };
}

export function labelHari(waktu: number, sekarang = new Date()) {
  const tanggal = new Date(waktu);
  const awal = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const selisih = Math.round((awal(sekarang) - awal(tanggal)) / 86_400_000);
  if (selisih <= 0) return "Hari ini";
  if (selisih === 1) return "Kemarin";
  return `${selisih} hari lalu`;
}
