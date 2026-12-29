export const WHATSAPP_NUMBER = '62895340133754';
export const PHONE_DISPLAY = '+62 895-3401-33754';
export const EMAIL_ADDRESS = 'diralaundry1@gmail.com';
export const STORE_ADDRESS = 'Jl. Haji Jaani No. 42, Jakarta Barat';
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Jl.+Haji+Jaani+No.+42+Jakarta+Barat';

export const HERO_IMAGE_URL = '/src/assets/images/hero-plang-dira.jpg';

export const STOREFRONT_IMAGE_URL = '/src/assets/images/outlet-dira-laundry.jpg';

export type DurationFilter = 'semua' | 'reguler' | 'kilat';

export interface PricelistItem {
  id: string;
  nama: string;
  minimal: string;
  minQty: number;
  unit: 'kg' | 'pcs';
  kilat: string;
  kilatPrice: number;
  reguler: string;
  regulerPrice: number;
}

export const PRICELIST_DATA: PricelistItem[] = [
  {
    id: 'cuci-setrika-reguler',
    nama: 'Cuci + Setrika Reguler',
    minimal: '3 kg',
    minQty: 3,
    unit: 'kg',
    kilat: 'Rp 15.000/kg',
    kilatPrice: 15000,
    reguler: 'Rp 9.000/kg',
    regulerPrice: 9000,
  },
  {
    id: 'cuci-kering-lipat',
    nama: 'Cuci Kering Lipat',
    minimal: '3 kg',
    minQty: 3,
    unit: 'kg',
    kilat: 'Rp 12.000/kg',
    kilatPrice: 12000,
    reguler: 'Rp 7.000/kg',
    regulerPrice: 7000,
  },
  {
    id: 'setrika-wangi-lipat',
    nama: 'Setrika Wangi & Lipat',
    minimal: '3 kg',
    minQty: 3,
    unit: 'kg',
    kilat: 'Rp 9.000/kg',
    kilatPrice: 9000,
    reguler: 'Rp 7.000/kg',
    regulerPrice: 7000,
  },
  {
    id: 'cuci-satuan-premium',
    nama: 'Cuci Satuan Premium',
    minimal: '1 pcs',
    minQty: 1,
    unit: 'pcs',
    kilat: 'Rp 20.000',
    kilatPrice: 20000,
    reguler: 'Rp 15.000',
    regulerPrice: 15000,
  },
  {
    id: 'cuci-lipat-baju-baby',
    nama: 'Cuci Lipat Baju Baby',
    minimal: '3 kg',
    minQty: 3,
    unit: 'kg',
    kilat: 'Rp 15.000/kg',
    kilatPrice: 15000,
    reguler: 'Rp 9.000/kg',
    regulerPrice: 9000,
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  mobileWide?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'white-sneakers',
    src: '/src/assets/images/galeri-sneakers-pouch.jpg',
    alt: 'Sneakers putih bersih dikemas rapi dalam pouch dengan silica gel',
    caption: 'Sneakers putih bersih, dikemas rapi dengan pouch & silica gel',
  },
  {
    id: 'adidas-samba',
    src: '/src/assets/images/galeri-sepatu-samba.jpg',
    alt: 'Sepatu sneaker Adidas Samba bersih pada bagian upper dan sol',
    caption: 'Deep clean sepatu hingga detail upper & sol',
  },
  {
    id: 'adidas-bag',
    src: '/src/assets/images/galeri-tas-olahraga.jpg',
    alt: 'Tas olahraga Adidas hitam hasil perawatan bersih',
    caption: 'Perawatan tas olahraga bersih & bebas bau',
    mobileWide: true,
  },
];

export function buildServiceOrderMessage(
  serviceName: string,
  durationLabel: string
): string {
  return `Halo Dira Laundry, saya mau pesan layanan ${serviceName} (${durationLabel}).`;
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}
