export interface DeliveryLocation {
  county: string;
  town: string;
  areas: string[];
  deliveryFee: number;
}

export const deliveryLocations: DeliveryLocation[] = [
  {
    county: "Nairobi",
    town: "Nairobi",
    areas: [
      "Westlands", "Kilimani", "Karen", "Lavington", "Kileleshwa", "Parklands",
      "Upperhill", "Hurlingham", "Ngong Road", "Lang'ata", "Embakasi", "Kasarani",
      "Roysambu", "Kahawa", "Ruiru", "Thika Road", "Eastleigh", "South B", "South C",
      "Donholm", "Umoja", "Kariobangi", "Dandora", "Kayole", "Githurai", "Zimmerman",
      "Pipeline", "Syokimau", "Kitengela", "Rongai", "Ngong", "CBD", "Industrial Area"
    ],
    deliveryFee: 0
  },
  {
    county: "Kiambu",
    town: "Kiambu",
    areas: [
      "Kiambu Town", "Thika", "Ruiru", "Limuru", "Kikuyu", "Githunguri",
      "Lari", "Gatundu", "Juja", "Ruaka", "Banana Hill", "Wangige", "Runda"
    ],
    deliveryFee: 200
  },
  {
    county: "Machakos",
    town: "Machakos",
    areas: [
      "Machakos Town", "Athi River", "Mavoko", "Kangundo", "Matungulu",
      "Yatta", "Mwala", "Masinga", "Kathiani"
    ],
    deliveryFee: 300
  },
  {
    county: "Kajiado",
    town: "Kajiado",
    areas: [
      "Kajiado Town", "Kitengela", "Ongata Rongai", "Ngong", "Bisil",
      "Namanga", "Loitokitok", "Magadi", "Olkejuado"
    ],
    deliveryFee: 250
  },
  {
    county: "Mombasa",
    town: "Mombasa",
    areas: [
      "Mombasa Island", "Nyali", "Bamburi", "Shanzu", "Kisauni", "Likoni",
      "Diani", "Ukunda", "Changamwe", "Port Reitz", "Tudor", "Kongowea"
    ],
    deliveryFee: 400
  },
  {
    county: "Kilifi",
    town: "Kilifi",
    areas: [
      "Kilifi Town", "Malindi", "Watamu", "Kaloleni", "Mariakani",
      "Rabai", "Ganze", "Magarini"
    ],
    deliveryFee: 450
  },
  {
    county: "Kwale",
    town: "Kwale",
    areas: [
      "Kwale Town", "Ukunda", "Diani", "Msambweni", "Lunga Lunga",
      "Matuga", "Kinango"
    ],
    deliveryFee: 500
  },
  {
    county: "Nakuru",
    town: "Nakuru",
    areas: [
      "Nakuru Town", "Naivasha", "Gilgil", "Molo", "Njoro", "Elburgon",
      "Bahati", "Subukia", "Rongai", "Menengai", "Pipeline", "Section 58"
    ],
    deliveryFee: 350
  },
  {
    county: "Uasin Gishu",
    town: "Eldoret",
    areas: [
      "Eldoret Town", "Turbo", "Soy", "Kesses", "Moiben", "Ainabkoi",
      "Pioneer", "Langas", "West Indies", "Huruma", "Kimumu"
    ],
    deliveryFee: 400
  },
  {
    county: "Meru",
    town: "Meru",
    areas: [
      "Meru Town", "Maua", "Mikinduri", "Nkubu", "Timau", "Githongo",
      "Kianjai", "Kithoka", "Urru"
    ],
    deliveryFee: 380
  },
  {
    county: "Kisumu",
    town: "Kisumu",
    areas: [
      "Kisumu Central", "Kondele", "Mamboleo", "Nyamasaria", "Ojolla",
      "Migosi", "Manyatta", "Nyalenda", "Dunga", "Kisian"
    ],
    deliveryFee: 450
  },
  {
    county: "Kakamega",
    town: "Kakamega",
    areas: [
      "Kakamega Town", "Mumias", "Lugari", "Butere", "Khwisero",
      "Matungu", "Navakholo", "Likuyani", "Malava", "Lurambi"
    ],
    deliveryFee: 420
  },
  {
    county: "Kericho",
    town: "Kericho",
    areas: [
      "Kericho Town", "Litein", "Kapkatet", "Sosiot", "Ainamoi",
      "Bureti", "Belgut", "Sigowet"
    ],
    deliveryFee: 400
  },
  {
    county: "Nyeri",
    town: "Nyeri",
    areas: [
      "Nyeri Town", "Karatina", "Mukurweini", "Othaya", "Tetu",
      "Kieni", "Mathira", "Chinga"
    ],
    deliveryFee: 320
  },
  {
    county: "Kirinyaga",
    town: "Kerugoya",
    areas: [
      "Kerugoya", "Kutus", "Kianyaga", "Baricho", "Ndia", "Gichugu",
      "Mwea", "Wang'uru"
    ],
    deliveryFee: 350
  },
  {
    county: "Murang'a",
    town: "Murang'a",
    areas: [
      "Murang'a Town", "Kenol", "Thika", "Makuyu", "Maragua", "Kandara",
      "Gatanga", "Kiharu", "Mathioya"
    ],
    deliveryFee: 280
  },
  {
    county: "Nyandarua",
    town: "Ol Kalou",
    areas: [
      "Ol Kalou", "Nyahururu", "Engineer", "Dundori", "Kinangop",
      "Kipipiri", "Ol Joro Orok"
    ],
    deliveryFee: 400
  },
  {
    county: "Laikipia",
    town: "Nanyuki",
    areas: [
      "Nanyuki", "Nyahururu", "Rumuruti", "Doldol", "Sipili",
      "Laikipia West", "Laikipia North", "Laikipia East"
    ],
    deliveryFee: 450
  },
  {
    county: "Embu",
    town: "Embu",
    areas: [
      "Embu Town", "Siakago", "Kyeni", "Runyenjes", "Mbeere North",
      "Mbeere South"
    ],
    deliveryFee: 370
  },
  {
    county: "Tharaka Nithi",
    town: "Kathwana",
    areas: [
      "Kathwana", "Chuka", "Marimanti", "Mukothima", "Tharaka North",
      "Tharaka South"
    ],
    deliveryFee: 380
  }
];

export const getDeliveryFee = (county: string, town: string): number => {
  const location = deliveryLocations.find(
    loc => loc.county === county && loc.town === town
  );
  return location?.deliveryFee || 500; // Default fee for unlisted areas
};