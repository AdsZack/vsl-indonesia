// Progres dan preferensi disimpan di HP memakai expo-sqlite/kv-store.

import Storage from "expo-sqlite/kv-store";
import { useSyncExternalStore } from "react";
import { Progres, progresAwal, tambahHasil } from "./progresLogika";

type Data = {
  progres: Progres;
  kameraCermin: boolean;
  getar: boolean;
};

const KUNCI = "vsli:data";

const dataAwal: Data = {
  progres: progresAwal,
  kameraCermin: true,
  getar: true,
};

function muat(): Data {
  try {
    const teks = Storage.getItemSync(KUNCI);
    if (!teks) return dataAwal;
    const tersimpan = JSON.parse(teks) as Partial<Data>;
    return {
      ...dataAwal,
      ...tersimpan,
      progres: { ...progresAwal, ...tersimpan.progres },
    };
  } catch {
    return dataAwal;
  }
}

let data = muat();
const pendengar = new Set<() => void>();

function simpan(baru: Data) {
  data = baru;
  Storage.setItemSync(KUNCI, JSON.stringify(data));
  pendengar.forEach((beriTahu) => beriTahu());
}

function berlangganan(beriTahu: () => void) {
  pendengar.add(beriTahu);
  return () => {
    pendengar.delete(beriTahu);
  };
}

const ambil = () => data;

// Layar yang memakai hook ini ikut diperbarui saat data berubah.
export function useData() {
  return useSyncExternalStore(berlangganan, ambil, ambil);
}

export function catatHasil(huruf: string, akurasi: number) {
  simpan({ ...data, progres: tambahHasil(data.progres, huruf, akurasi) });
}

export function aturPreferensi(
  preferensi: Partial<Pick<Data, "kameraCermin" | "getar">>,
) {
  simpan({ ...data, ...preferensi });
}
