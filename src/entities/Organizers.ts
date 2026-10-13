import pic1 from "@assets/images/previous-year/pic-1.png";
import pic2 from "@assets/images/previous-year/pic-2.png";
import pic3 from "@assets/images/previous-year/pic-3.png";
import pic4 from "@assets/images/previous-year/pic-4.png";
import pic5 from "@assets/images/previous-year/pic-5.png";
import pic6 from "@assets/images/previous-year/pic-6.png";
import pic7 from "@assets/images/previous-year/pic-7.png";
import pic8 from "@assets/images/previous-year/pic-8.png";
import pic9 from "@assets/images/previous-year/pic-9.png";
import alfabank from "@assets/logos/alfabank.svg";
import jet from "@assets/logos/jet.svg";
import urfu from "@assets/logos/logo_urfu.svg";
import nexign from "@assets/logos/nexign.svg";
import tmk from "@assets/logos/tmk.svg";
import ucsb from "@assets/logos/ucsb.svg";

// Центральное фото (pic-2) стоит ровно посередине
export const PreviousYearPhotos = [
  pic1,
  pic3,
  pic4,
  pic5,
  pic2,
  pic6,
  pic7,
  pic8,
  pic9,
];

export const Organizers = [
  {
    logo: urfu,
    name: "Уральский федеральный университет",
    organizer: true,
    class: "col-span-2 lg:col-span-3",
  },
  {
    logo: ucsb,
    name: "УЦСБ",
    organizer: true,
    class: "col-span-2 lg:col-span-3",
  },
  { logo: alfabank, name: "Альфа Банк", class: "col-span-2" },
  { logo: jet, name: "Jet", class: "col-span-2" },
  { logo: nexign, name: "Nexign", class: "col-span-1 lg:col-span-2" },
  // { logo: tbank, name: "Т-Банк", class: "col-span-1 lg:col-span-2" },
  {
    logo: tmk,
    name: "Трубная металлургическая компания",
    class: "col-span-1 lg:col-span-2",
  },
];
