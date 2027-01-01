// Data alfabet BISINDO. Cakupan aplikasi saat ini hanya huruf.

import { ImageSourcePropType } from "react-native";

// J dan R memakai gerakan, jadi tidak bisa dinilai dari satu frame kamera.
const HURUF_DINAMIS = ["J", "R"];

export const daftarHuruf = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  .split("")
  .map((huruf) => ({
    huruf,
    dinamis: HURUF_DINAMIS.includes(huruf),
    gambar: GAMBAR[huruf],
  }));

// Sesuaikan dengan kelas yang benar-benar dilatih pada model YOLO.
export const hurufLatihan = daftarHuruf.filter((item) => !item.dinamis);

export const JUMLAH_SOAL = 5;

// Data contoh. Nanti diganti dengan progres yang disimpan di perangkat.
export const progres = { dikuasai: 12, streak: 5, xp: 240 };

export const persenDikuasai = Math.round(
  (progres.dikuasai / daftarHuruf.length) * 100,
);

const GAMBAR: Partial<Record<string, ImageSourcePropType>> = {
  A: require("../../assets/images/a.jpeg"),
};
