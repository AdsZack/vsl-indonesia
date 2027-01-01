// Data alfabet BISINDO. Cakupan aplikasi saat ini hanya huruf.

import { ImageSourcePropType } from "react-native";

// J dan R memakai gerakan, jadi tidak bisa dinilai dari satu frame kamera.
const HURUF_DINAMIS = ["J", "R"];

const GAMBAR: Partial<Record<string, ImageSourcePropType>> = {
  A: require("../../assets/images/a.jpeg"),
  B: require("../../assets/images/b.jpeg"),
  C: require("../../assets/images/c.jpeg"),
  D: require("../../assets/images/d.jpeg"),
  E: require("../../assets/images/e.jpeg"),
  F: require("../../assets/images/f.jpeg"),
  G: require("../../assets/images/g.jpeg"),
  H: require("../../assets/images/h.jpeg"),
  I: require("../../assets/images/i.jpeg"),
  J: require("../../assets/images/j.jpeg"),
  K: require("../../assets/images/k.jpeg"),
  L: require("../../assets/images/l.jpeg"),
  M: require("../../assets/images/m.jpeg"),
  N: require("../../assets/images/n.jpeg"),
  O: require("../../assets/images/o.jpeg"),
  P: require("../../assets/images/p.jpeg"),
  Q: require("../../assets/images/q.jpeg"),
  R: require("../../assets/images/r.jpeg"),
  S: require("../../assets/images/s.jpeg"),
  T: require("../../assets/images/t.jpeg"),
  U: require("../../assets/images/u.jpeg"),
  V: require("../../assets/images/v.jpeg"),
  W: require("../../assets/images/w.jpeg"),
  X: require("../../assets/images/x.jpeg"),
  Y: require("../../assets/images/y.jpeg"),
  Z: require("../../assets/images/z.jpeg"),
};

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
