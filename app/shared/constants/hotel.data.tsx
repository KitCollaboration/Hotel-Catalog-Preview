import { CgSmartHomeRefrigerator } from "react-icons/cg";
import { FaSwimmer } from "react-icons/fa";
import { IoTvOutline, IoWifi } from "react-icons/io5";
import { PiHairDryer } from "react-icons/pi";
import { TbAirConditioning, TbTemperatureCelsius } from "react-icons/tb";

export type HotelData = Record<
  string,
  { en: IHotelData; th?: IHotelData; color: string; textColor: string }
>;

export const hotelData: HotelData = {
  dmn: {
    color: "#D1AB4E",
    textColor: "#4A3525",
    en: {
      hero: {
        hotelName: "De Manor Chiangmai Hotel",
        hotelType: "Hotel",
        province: "Chiangmai",
        hero: "Where Premium Comfort Meets Smart Value",
        desc: "Modern boutique hotel designed for travelers who value comfort, atmosphere, and unforgettable experiences.",
        booking: "Book Now",
        exploreRoom: "Explore Room",
        coverBg: "/dmn/dmn-cover.jpg",
      },
      navbar: {
        hotelIcon: "De Manor Hotel",
        room: "Rooms",
        about: "About",
        facilities: "Facilities",
        contact: "Contact",
        picture: "Picture",
      },
      about: {
        label: "About Hotel",
        title: "Experience the Best of Chiang Mai, Elegantly Restored",
        desc: "Located near the city center, our hotel combines minimalist modern design with warm hospitality to create a relaxing and memorable experience for every guest.",
        roomAmount: "x",
        roomLabel: "Rooms",
        star: "4.5",
        guestRate: "102",
        guestLabel: "Guest Rating",
        image: "/dmn/de-manor-suit.png",
      },
      rooms: {
        title: "our rooms",
        label: "Choose Your Perfect Stay",
        reserve: "Reserve",
        room: [
          {
            roomName: "Studio Double Room",
            image: "/dmn/studio-double-bed-room.png",
            price: "฿x,xxx / Night",
            roomDesc:
              "A cozy and modern space featuring a comfortable double bed, perfect for solo travelers or couples seeking a smart, relaxing stay.",
            reserveBtn: "Reserve Room",
          },
          {
            roomName: "Premier Twin Room",
            image: "/dmn/premier-twin-room.png",
            price: "฿x,xxx / Night",
            roomDesc:
              "Bright and smartly designed with twin beds and premium amenities, offering the ideal blend of comfort and flexibility for friends or colleagues.",
            reserveBtn: "Reserve Room",
          },
          {
            roomName: "Executive Balcony Twin Room",
            image: "/dmn/eb-twin-room.png",
            price: "฿x,xxx / Night",
            roomDesc:
              "Elevate your stay with extra space, twin beds, and a private balcony to enjoy fresh air and city views. Perfect for an extended getaway.",
            reserveBtn: "Reserve Room",
          },
          {
            roomName: "Luxury Double Room",
            image: "/dmn/luxury-double-room.png",
            price: "฿x,xxx / Night",
            roomDesc:
              "Experience sophisticated comfort with an oversized double bed, premium interiors, and curated amenities designed for ultimate relaxation.",
            reserveBtn: "Reserve Room",
          },
          {
            roomName: "De Manor Suite",
            image: "/dmn/de-manor-suit.png",
            price: "฿x,xxx / Night",
            roomDesc:
              "Our signature and most spacious suite, featuring a separate living area, top-tier luxury details, and an unmatched sense of privacy.",
            reserveBtn: "Reserve Room",
          },
        ],
      },
      facilities: [
        { title: "Water heater", icon: <TbTemperatureCelsius /> },
        {
          title: "Cable TV",
          icon: <IoTvOutline />,
        },
        {
          title: "Air-conditioner",
          icon: <TbAirConditioning />,
        },
        {
          title: "Refrigerator",
          icon: <CgSmartHomeRefrigerator />,
        },
        {
          title: "Hair Dryer",
          icon: <PiHairDryer />,
        },
        {
          title: "Wifi @ Room",
          icon: <IoWifi />,
        },
        {
          title: "Swimming Pool",
          icon: <FaSwimmer />,
        },
      ],
      cta: {
        label: "Booking Now",
        title: "Book Your Dream Stay Today",
        desc: "Enjoy exclusive luxury experiences tailored for your perfect getaway.",
        reserveBtn: "Reserve Now",
      },
      footer: {
        hotelName: "De Manor Chiangmai Hotel",
        desc: "Luxury on budget hotel in Chiangmai",
        booking: "Booking",
        instragram: "Instragram",
        facebook: "Facebook",
      },
      contact: {
        email: "demanorcmhotel@gmail.com",
        phone: "098 496 4266",
        location:
          "43 ตำบลหนองป่าครั่ง อำเภอเมืองเชียงใหม่ หนองป่าครั่ง เมือง เชียงใหม่ 50000, Chiang Mai, Thailand, Chiang Mai, Chiang Mai, Thailand, 50000",
      },
    },
    th: {
      hero: {
        hotelName: "โรงแรม เดอ มาเนอร์ เชียงใหม่",
        hotelType: "โรงแรม",
        province: "เชียงใหม่",
        hero: "ความสะดวกสบายระดับพรีเมียม ในราคาที่คุ้มค่า",
        desc: "โรงแรมบูติกสไตล์โมเดิร์นที่ออกแบบมาเพื่อนักเดินทางที่ให้ความสำคัญกับความสะดวกสบาย บรรยากาศ และประสบการณ์ที่น่าจดจำ",
        booking: "จองเลย",
        exploreRoom: "ดูห้องพัก",
        coverBg: "/dmn/dmn-cover.jpg",
      },
      navbar: {
        hotelIcon: "De Manor Hotel",
        room: "ห้องพัก",
        about: "เกี่ยวกับเรา",
        facilities: "สิ่งอำนวยความสะดวก",
        contact: "ติดต่อเรา",
        picture: "รูปภาพ",
      },
      about: {
        label: "เกี่ยวกับโรงแรม",
        title:
          "สัมผัสประสบการณ์ที่ดีที่สุดในเชียงใหม่ รายล้อมด้วยความผ่อนคลายอย่างมีระดับ",
        desc: "ตั้งอยู่ใกล้ใจกลางเมือง โรงแรมของเราผสมผสานการออกแบบสไตล์มินิมอลร่วมสมัยเข้ากับการต้อนรับที่อบอุ่น เพื่อมอบประสบการณ์ที่ผ่อนคลายและน่าจดจำให้แก่แขกทุกท่าน",
        roomAmount: "x",
        roomLabel: "ห้องพัก",
        star: "x.x",
        guestRate: "x",
        guestLabel: "รีวิวจากผู้เข้าพัก",
        image: "/dmn/de-manor-suit.png",
      },
      rooms: {
        title: "ห้องพักของเรา",
        label: "เลือกห้องพักที่ตอบโจทย์ไลฟ์สไตล์ของคุณ",
        reserve: "จองห้องพัก",
        room: [
          {
            roomName: "Studio Double Room",
            image: "/dmn/studio-double-bed-room.png",
            price: "฿x,xxx / คืน",
            roomDesc:
              "พื้นที่พักผ่อนอันอบอุ่นและทันสมัย มาพร้อมเตียงเดี่ยวขนาดใหญ่ (Double Bed) เหมาะอย่างยิ่งสำหรับนักเดินทางคนเดียวหรือคู่รักที่มองหาการพักผ่อนที่ลงตัวและแสนสบาย",
            reserveBtn: "จองห้องพัก",
          },
          {
            roomName: "Premier Twin Room",
            image: "/dmn/premier-twin-room.png",
            price: "฿x,xxx / คืน",
            roomDesc:
              "ห้องพักบรรยากาศโปร่งสบาย ปลอดโปร่ง จัดวางเตียงคู่ (Twin Beds) พร้อมสิ่งอำนวยความสะดวกครบครัน ตอบโจทย์ทั้งการมาพักผ่อนกับเพื่อนหรือเพื่อนร่วมงาน",
            reserveBtn: "จองห้องพัก",
          },
          {
            roomName: "Executive Balcony Twin Room",
            image: "/dmn/eb-twin-room.png",
            price: "฿x,xxx / คืน",
            roomDesc:
              "ยกระดับการพักผ่อนด้วยพื้นที่ที่กว้างขวางยิ่งขึ้น เตียงคู่ และระเบียงส่วนตัวสำหรับรับลมชมวิวเมืองเชียงใหม่ เหมาะสำหรับการพักผ่อนระยะยาว",
            reserveBtn: "จองห้องพัก",
          },
          {
            roomName: "Luxury Double Room",
            image: "/dmn/luxury-double-room.png",
            price: "฿x,xxx / คืน",
            roomDesc:
              "สัมผัสความหรูหราเหนือระดับด้วยเตียงเดี่ยวขนาดใหญ่พิเศษ การตกแต่งภายในระดับพรีเมียม และสิ่งอำนวยความสะดวกที่คัดสรรมาเพื่อความผ่อนคลายสูงสุดของคุณ",
            reserveBtn: "จองห้องพัก",
          },
          {
            roomName: "De Manor Suite",
            image: "/dmn/de-manor-suit.png",
            price: "฿x,xxx / คืน",
            roomDesc:
              "ห้องสวีทที่เป็นเอกลักษณ์และกว้างขวางที่สุดของเรา แยกสัดส่วนห้องนั่งเล่นอย่างชัดเจน ตกแต่งด้วยความหรูหราขั้นสุด เพื่อมอบความเป็นส่วนตัวที่ไม่มีใครเทียบได้",
            reserveBtn: "จองห้องพัก",
          },
        ],
      },
      facilities: [
        { title: "เครื่องทำน้ำอุ่น", icon: <TbTemperatureCelsius /> },
        {
          title: "เคเบิลทีวี",
          icon: <IoTvOutline />,
        },
        {
          title: "เครื่องปรับอากาศ",
          icon: <TbAirConditioning />,
        },
        {
          title: "ตู้เย็น",
          icon: <CgSmartHomeRefrigerator />,
        },
        {
          title: "ไดร์เป่าผม",
          icon: <PiHairDryer />,
        },
        {
          title: "บริการ Wifi ในห้องพัก",
          icon: <IoWifi />,
        },
        {
          title: "สระว่ายน้ำ",
          icon: <FaSwimmer />,
        },
      ],
      cta: {
        label: "จองห้องพักเลย",
        title: "จองการเข้าพักในฝันของคุณวันนี้",
        desc: "เพลิดเพลินไปกับประสบการณ์การพักผ่อนสุดพิเศษที่ออกแบบมาเพื่อทริปที่สมบูรณ์แบบของคุณ",
        reserveBtn: "จองเลย",
      },
      footer: {
        hotelName: "โรงแรม เดอ มาเนอร์ เชียงใหม่",
        desc: "โรงแรมหรูในราคาประหยัด ใจกลางเชียงใหม่",
        booking: "การจองห้องพัก",
        instragram: "Instagram",
        facebook: "Facebook",
      },
      contact: {
        email: "demanorcmhotel@gmail.com",
        phone: "098 496 4266",
        location:
          "43 ตำบลหนองป่าครั่ง อำเภอเมืองเชียงใหม่ หนองป่าครั่ง เมือง เชียงใหม่ 50000, Chiang Mai, Thailand, Chiang Mai, Chiang Mai, Thailand, 50000",
      },
    },
  },
};

export interface IHotelData {
  hero: {
    hotelName: string;
    hotelType: string;
    province: string;
    hero: string;
    desc: string;
    booking: string;
    exploreRoom: string;
    coverBg: string;
  };
  navbar: {
    room: string;
    about: string;
    facilities: string;
    contact: string;
    picture: string;
    hotelIcon: string;
  };
  about: {
    label: string;
    title: string;
    desc: string;
    roomAmount: string;
    roomLabel: string;
    star: string;
    guestRate: string;
    guestLabel: string;
    image: string;
  };
  rooms: {
    title: string;
    label: string;
    reserve: string;
    room: {
      roomName: string;
      image: string;
      price: string;
      roomDesc: string;
      reserveBtn: string;
    }[];
  };
  facilities: {
    icon: React.ReactNode;
    title: string;
  }[];
  cta: {
    label: string;
    title: string;
    desc: string;
    reserveBtn: string;
  };
  footer: {
    hotelName: string;
    desc: string;
    instragram?: string;
    facebook?: string;
    booking: string;
  };
  contact: {
    email: string;
    phone: string;
    location: string;
  };
}
