import type { StaticImageData } from "next/image";
import thali from "@/assets/img/home/thali.jpg";
import bread from "@/assets/img/menu/bread.jpg";
import dessert from "@/assets/img/menu/dessert.jpg";
import maincourse from "@/assets/img/menu/maincourse.jpg";
import rice from "@/assets/img/menu/rice.jpg";
import starter from "@/assets/img/menu/starter.jpg";
import type { CATEGORY_LABELS } from "./format";

type Category = keyof typeof CATEGORY_LABELS;

export const CATEGORY_PHOTOS: Record<Category | "all", StaticImageData> = {
  all: thali,
  starter,
  maincourse,
  rice,
  bread,
  dessert,
};

/** Wikimedia Commons photos used for the category tiles (licences require credit). */
export const PHOTO_CREDITS = [
  { what: "Paneer tikka", by: "Shikharkrati3119", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Home_made_Paneer_Tikka_prepared_in_air_frier.jpg" },
  { what: "Butter chicken", by: "Joe mon bkk", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Butter_Chicken_0000x0000_0.jpg" },
  { what: "Biryani", by: "Oleg Yunakov", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:A_Biryani.jpg" },
  { what: "Naan", by: "Benoît Prieur", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Azur_Afghan_(Lyon)_-_un_nan.jpg" },
  { what: "Gulab jamun", by: "Upendra Kanda", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Bowl_of_Gulab_Jamuns.jpg" },
] as const;
