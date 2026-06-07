import { CgSmartHomeRefrigerator } from "react-icons/cg";
import { FaSwimmer } from "react-icons/fa";
import { IoTvOutline, IoWifi } from "react-icons/io5";
import { PiHairDryer } from "react-icons/pi";
import { TbAirConditioning, TbTemperatureCelsius } from "react-icons/tb";

export type HotelData = Record<
  string,
  {
    en: IHotelData;
    th?: IHotelData;
    color: string;
    textColor: string;
    mapSrc: string;
  }
>;

export const hotelData: HotelData = {
  dmn: {
    color: "#D1AB4E",
    textColor: "#4A3525",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4096.941563924954!2d99.01955377519819!3d18.78690868235906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30da25afcfa07213%3A0xfd1b42df7c724ada!2sDe%20Manor%20Chiangmai%20Hotel!5e1!3m2!1sth!2sth!4v1780050619656!5m2!1sth!2sth",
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
  dsp: {
    color: "#D1AB4E",
    textColor: "#4A3525",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1243.569882182795!2d98.9909778362167!3d18.793881180623117!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30da3bff86d41fc9%3A0x81e9e9f3325b1d5f!2sDe%20Sripoom%20Hotel!5e1!3m2!1sth!2sth!4v1780414771471!5m2!1sth!2sth",
    en: {
      hero: {
        hotelName: "De Sripoom Hotel",
        hotelType: "Hotel",
        province: "Chiangmai",
        hero: "Where Premium Comfort Meets Smart Value",
        desc: "Modern boutique hotel designed for travelers who value comfort, atmosphere, and unforgettable experiences.",
        booking: "Book Now",
        exploreRoom: "Explore Room",
        coverBg: "/dsp/dsp-cover.jpg",
      },
      navbar: {
        hotelIcon: "De Sripoom Hotel",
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
        star: "4.4",
        guestRate: "212",
        guestLabel: "Guest Rating",
        image: "/dmn/de-manor-suit.png",
      },
      rooms: {
        title: "our rooms",
        label: "Choose Your Perfect Stay",
        reserve: "Reserve",
        room: [
          {
            roomName: "Deluxe Double Room with Bath",
            image: "/dsp/dd-room.jpg",
            price: "฿x,xxx / Night",
            roomDesc:
              "A cozy and modern space featuring a plush double bed and a private bathtub, perfect for solo travelers or couples seeking a smart, relaxing soak.",
            reserveBtn: "Reserve Room",
          },
          {
            roomName: "Double Room with Balcony",
            image: "/dsp/db-room.jpg",
            price: "฿x,xxx / Night",
            roomDesc:
              "Bright and smartly designed with a comfortable double bed and a private balcony to enjoy fresh air and scenic views. Ideal for couples or solo explorers.",
            reserveBtn: "Reserve Room",
          },
          {
            roomName: "Studio with Spa Bath",
            image: "/dsp/ssb-room.jpg",
            price: "฿x,xxx / Night",
            roomDesc:
              "Elevate your stay with extra space, premium amenities, and a luxurious in-room spa bath designed for ultimate pampering and relaxation.",
            reserveBtn: "Reserve Room",
          },
          {
            roomName: "Double Room with Mountain View",
            image: "/dsp/mv-room.jpg",
            price: "฿x,xxx / Night",
            roomDesc:
              "Experience sophisticated comfort with an oversized double bed and stunning, unobstructed mountain views right from your window.",
            reserveBtn: "Reserve Room",
          },
          {
            roomName: "De Manor Suite",
            image: "/dsp/ssb-room.jpg",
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
        hotelName: "De Sripoom Hotel",
        desc: "Luxury on budget hotel in Chiangmai",
        booking: "Booking",
        instragram: "Instragram",
        facebook: "Facebook",
      },
      contact: {
        email: "bughaisear@gmail.com",
        phone: "062 037 4422",
        location:
          "De Sripoom Hotel 22 Sripoomroad Lane 1, Chiang Mai, Thailand, 50200",
      },
    },
    th: {
      hero: {
        hotelName: "โรงแรม เดอ ศรีภูมิ",
        hotelType: "โรงแรม",
        province: "เชียงใหม่",
        hero: "นิยามใหม่ของความสะดวกสบายระดับพรีเมียม ในราคาที่คุ้มค่า",
        desc: "โรงแรมบูติกสไตล์โมเดิร์นที่ออกแบบมาเพื่อนักเดินทางที่ให้ความสำคัญกับความสะดวกสบาย บรรยากาศที่ดี และประสบการณ์ที่น่าประทับใจ",
        booking: "จองเลย",
        exploreRoom: "ดูห้องพัก",
        coverBg: "/dsp/dsp-cover.jpg",
      },
      navbar: {
        hotelIcon: "De Sripoom Hotel",
        room: "ห้องพัก",
        about: "เกี่ยวกับเรา",
        facilities: "สิ่งอำนวยความสะดวก",
        contact: "ติดต่อเรา",
        picture: "รูปภาพ",
      },
      about: {
        label: "เกี่ยวกับโรงแรม",
        title:
          "สัมผัสประสบการณ์ที่ดีที่สุดในเชียงใหม่ รายล้อมด้วยการตกแต่งอย่างมีระดับ",
        desc: "ตั้งอยู่ใกล้ใจกลางเมือง โรงแรมของเราผสมผสานการออกแบบสไตล์มินิมอลร่วมสมัยเข้ากับการต้อนรับที่อบอุ่น เพื่อมอบประสบการณ์ที่ผ่อนคลายและน่าจดจำให้แก่ผู้เข้าพักทุกท่าน",
        roomAmount: "x",
        roomLabel: "ห้องพัก",
        star: "4.4",
        guestRate: "212",
        guestLabel: "รีวิวจากผู้เข้าพัก",
        image: "/dmn/de-manor-suit.png",
      },
      rooms: {
        title: "ห้องพักของเรา",
        label: "เลือกห้องพักที่สมบูรณ์แบบสำหรับคุณ",
        reserve: "จองห้องพัก",
        room: [
          {
            roomName: "Deluxe Double Room with Bath",
            image: "/dsp/dd-room.jpg",
            price: "฿x,xxx / คืน",
            roomDesc:
              "พื้นที่พักผ่อนที่อบอุ่นและทันสมัย มาพร้อมเตียงเดี่ยวขนาดใหญ่ (Double Bed) และอ่างอาบน้ำส่วนตัว เหมาะอย่างยิ่งสำหรับนักเดินทางคนเดียวหรือคู่รักที่ต้องการแช่น้ำผ่อนคลายอย่างชาญฉลาด",
            reserveBtn: "จองห้องนี้",
          },
          {
            roomName: "Double Room with Balcony",
            image: "/dsp/db-room.jpg",
            price: "฿x,xxx / คืน",
            roomDesc:
              "ห้องพักบรรยากาศโปร่งสบายพร้อมการออกแบบที่ลงตัว มีเตียงเดี่ยวขนาดใหญ่และระเบียงส่วนตัวสำหรับรับลมชมวิว เหมาะสำหรับคู่รักหรือผู้ที่ชอบออกไปสำรวจเมือง",
            reserveBtn: "จองห้องนี้",
          },
          {
            roomName: "Studio with Spa Bath",
            image: "/dsp/ssb-room.jpg",
            price: "฿x,xxx / คืน",
            roomDesc:
              "ยกระดับการเข้าพักของคุณด้วยพื้นที่ที่กว้างขวางขึ้น สิ่งอำนวยความสะดวกระดับพรีเมียม และอ่างสปาส่วนตัวในห้องพักที่ออกแบบมาเพื่อการดูแลตัวเองและการผ่อนคลายขั้นสูงสุด",
            reserveBtn: "จองห้องนี้",
          },
          {
            roomName: "Double Room with Mountain View",
            image: "/dsp/mv-room.jpg",
            price: "฿x,xxx / คืน",
            roomDesc:
              "สัมผัสความสะดวกสบายเหนือระดับด้วยเตียงเดี่ยวขนาดใหญ่พิเศษและวิวภูเขาอันงดงามแบบไม่มีอะไรบดบัง สรวงสวรรค์ส่วนตัวส่งตรงจากหน้าต่างห้องพักของคุณ",
            reserveBtn: "จองห้องนี้",
          },
          {
            roomName: "De Manor Suite",
            image: "/dsp/ssb-room.jpg",
            price: "฿x,xxx / คืน",
            roomDesc:
              "ห้องสวีทที่เป็นเอกลักษณ์และกว้างขวางที่สุดของเรา โดดเด่นด้วยพื้นที่นั่งเล่นแยกเป็นสัดส่วน รายละเอียดความหรูหราระดับท็อปคลาส และมอบความเป็นส่วนตัวที่ไม่มีใครเทียบได้",
            reserveBtn: "จองห้องนี้",
          },
        ],
      },
      facilities: [
        { title: "เครื่องทำน้ำอุ่น", icon: <TbTemperatureCelsius /> },
        {
          title: "ทีวีเคเบิล",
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
          title: "อินเทอร์เน็ตไร้สาย (Wi-Fi)",
          icon: <IoWifi />,
        },
        {
          title: "สระว่ายน้ำ",
          icon: <FaSwimmer />,
        },
      ],
      cta: {
        label: "จองเลย",
        title: "จองห้องพักในฝันของคุณวันนี้",
        desc: "เพลิดเพลินกับประสบการณ์ความหรูหราสุดพิเศษที่ออกแบบมาเพื่อการพักผ่อนที่สมบูรณ์แบบของคุณ",
        reserveBtn: "จองตอนนี้",
      },
      footer: {
        hotelName: "De Sripoom Hotel",
        desc: "โรงแรมหรูในราคาประหยัด ใจกลางเชียงใหม่",
        booking: "การจองห้องพัก",
        instragram: "Instagram",
        facebook: "Facebook",
      },
      contact: {
        email: "bughaisear@gmail.com",
        phone: "062 037 4422",
        location:
          "โรงแรมเดอ ศรีภูมิ 22 ถนนศรีภูมิ ซอย 1 ตำบลศรีภูมิ อำเภอเมืองเชียงใหม่ จังหวัดเชียงใหม่ 50200",
      },
    },
  },
  pbh: {
    color: "#D1AB4E",
    textColor: "#4A3525",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4096.792545251335!2d98.97381780779399!3d18.79303410000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30da3a855f81dc0b%3A0xf626974ce323e72f!2sThe%20Peaberry%20Boutique%20Hotel!5e1!3m2!1sth!2sth!4v1780821841482!5m2!1sth!2sth",
    en: {
      hero: {
        hotelName: "The Peaberry Boutique Hotel",
        hotelType: "Hotel",
        province: "Chiangmai",
        hero: "Where Premium Comfort Meets Smart Value",
        desc: "Modern boutique hotel designed for travelers who value comfort, atmosphere, and unforgettable experiences.",
        booking: "Book Now",
        exploreRoom: "Explore Room",
        coverBg: "/pbh/pbh-cover.jpg",
      },
      navbar: {
        hotelIcon: "Peaberry Boutique Hotel",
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
        star: "4.7",
        guestRate: "196",
        guestLabel: "Guest Rating",
        image: "/dmn/de-manor-suit.png",
      },
      rooms: {
        title: "our rooms",
        label: "Choose Your Perfect Stay",
        reserve: "Reserve",
        room: [
          {
            roomName: "Double Bed Superior Room",
            image: "/pbh/dbs-room.jpg",
            price: "฿x,xxx / Night",
            roomDesc:
              "A cozy and modern space featuring a plush double bed and a private bathtub, perfect for solo travelers or couples seeking a smart, relaxing soak.",
            reserveBtn: "Reserve Room",
          },
          {
            roomName: "Superior King Size Room",
            image: "/pbh/sks-room.jpg",
            price: "฿x,xxx / Night",
            roomDesc:
              "An upscale, spacious retreat boasting an ultra-comfortable king-size bed and a private bathtub, designed for those who appreciate extra room to unwind in style.",
            reserveBtn: "Reserve Room",
          },
          {
            roomName: "Deluxe Family Room",
            image: "/pbh/df-room.jpg",
            price: "฿x,xxx / Night",
            roomDesc:
              "A generously sized, family-friendly suite featuring multiple bedding options and an ensuite bathroom, thoughtfully designed to provide comfort and bonding space for the whole group.",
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
      ],
      cta: {
        label: "Booking Now",
        title: "Book Your Dream Stay Today",
        desc: "Enjoy exclusive luxury experiences tailored for your perfect getaway.",
        reserveBtn: "Reserve Now",
      },
      footer: {
        hotelName: "The Peaberry Boutique Hotel",
        desc: "Luxury Boutique on budget hotel in Chiangmai",
        booking: "Booking",
        instragram: "Instragram",
        facebook: "Facebook",
      },
      contact: {
        email: "peaberrycm@gmail.com",
        phone: "093 297 4437",
        location:
          "11/1 ถ.อารักษ์ ตำบลศรีภูมิ อำเภอเมืองเชียงใหม่ เชียงใหม่ 50200",
      },
    },
    th: {
      hero: {
        hotelName: "เดอะ พีเบอร์รี่ บูทีค โฮเทล",
        hotelType: "โรงแรม",
        province: "เชียงใหม่",
        hero: "ความสะดวกสบายระดับพรีเมียม ในราคาที่คุ้มค่า",
        desc: "โรงแรมบูทีคสไตล์โมเดิร์นที่ออกแบบมาเพื่อนักเดินทางที่ให้ความสำคัญกับความสะดวกสบาย บรรยากาศที่ดี และประสบการณ์ที่น่าประทับใจ",
        booking: "จองเลย",
        exploreRoom: "ดูห้องพัก",
        coverBg: "/pbh/pbh-cover.jpg",
      },
      navbar: {
        hotelIcon: "เดอะ พีเบอร์รี่ บูทีค โฮเทล",
        room: "ห้องพัก",
        about: "เกี่ยวกับเรา",
        facilities: "สิ่งอำนวยความสะดวก",
        contact: "ติดต่อเรา",
        picture: "รูปภาพ",
      },
      about: {
        label: "เกี่ยวกับโรงแรม",
        title:
          "สัมผัสสิ่งที่ดีที่สุดของเชียงใหม่ ในบรรยากาศที่รีโนเวทอย่างมีระดับ",
        desc: "ตั้งอยู่ใกล้ใจกลางเมือง โรงแรมของเราผสมผสานการออกแบบสไตล์โมเดิร์นมินิมอลเข้ากับการต้อนรับที่อบอุ่น เพื่อสร้างประสบการณ์ที่ผ่อนคลายและน่าจดจำให้กับแขกทุกท่าน",
        roomAmount: "x",
        roomLabel: "ห้องพัก",
        star: "4.7",
        guestRate: "196",
        guestLabel: "รีวิวจากผู้เข้าพัก",
        image: "/dmn/de-manor-suit.png",
      },
      rooms: {
        title: "ห้องพักของเรา",
        label: "เลือกห้องพักที่สมบูรณ์แบบสำหรับคุณ",
        reserve: "สำรองห้องพัก",
        room: [
          {
            roomName: "Double Bed Superior Room",
            image: "/pbh/dbs-room.jpg",
            price: "฿x,xxx / คืน",
            roomDesc:
              "พื้นที่พักผ่อนที่อบอุ่นและทันสมัย มาพร้อมเตียงคู่หนานุ่มและอ่างอาบน้ำส่วนตัว เหมาะสำหรับผู้เข้าพักคนเดียวหรือคู่รักที่ต้องการแช่น้ำผ่อนคลายสบายๆ",
            reserveBtn: "จองห้องพัก",
          },
          {
            roomName: "Superior King Size Room",
            image: "/pbh/sks-room.jpg",
            price: "฿x,xxx / คืน",
            roomDesc:
              "ยกระดับการพักผ่อนด้วยห้องพักที่กว้างขวางขึ้น โดดเด่นด้วยเตียงคิงไซส์หนานุ่มเป็นพิเศษและอ่างอาบน้ำส่วนตัว ออกแบบมาสำหรับผู้ที่ชอบพื้นที่กว้างขวางเพื่อการพักผ่อนอย่างมีสไตล์",
            reserveBtn: "จองห้องพัก",
          },
          {
            roomName: "Deluxe Family Room",
            image: "/pbh/df-room.jpg",
            price: "฿x,xxx / คืน",
            roomDesc:
              "ห้องพักขนาดใหญ่สำหรับครอบครัว รองรับการเข้าพักด้วยเตียงหลากหลายรูปแบบพร้อมห้องน้ำในตัว ออกแบบอย่างใส่ใจเพื่อให้ความสะดวกสบายและพื้นที่แห่งความสุขสำหรับทุกคนในกลุ่ม",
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
          title: "ฟรี Wi-Fi ในห้องพัก",
          icon: <IoWifi />,
        },
      ],
      cta: {
        label: "จองห้องพักตอนนี้",
        title: "จองห้องพักในฝันของคุณวันนี้",
        desc: "เพลิดเพลินไปกับการพักผ่อนสุดพิเศษที่ออกแบบมาเพื่อการพักผ่อนที่สมบูรณ์แบบของคุณ",
        reserveBtn: "จองเลย",
      },
      footer: {
        hotelName: "เดอะ พีเบอร์รี่ บูทีค โฮเทล",
        desc: "โรงแรมบูทีคสุดหรูในราคาประหยัด ใจกลางเชียงใหม่",
        booking: "การจองห้องพัก",
        instragram: "Instagram",
        facebook: "Facebook",
      },
      contact: {
        email: "peaberrycm@gmail.com",
        phone: "093 297 4437",
        location:
          "11/1 ถ.อารักษ์ ตำบลศรีภูมิ อำเภอเมืองเชียงใหม่ เชียงใหม่ 50200",
      },
    },
  },
  nps: {
    color: "#D1AB4E",
    textColor: "#4A3525",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2048.418730977482!2d98.98048258189125!3d18.791188000000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30da3b3744c173e7%3A0x31c234ef4ef66644!2sNANEE%20Phra%20Singh!5e1!3m2!1sth!2sth!4v1780844679222!5m2!1sth!2sth",
    en: {
      hero: {
        hotelName: "NANEE Phra Singh Hotel",
        hotelType: "Hotel",
        province: "Chiangmai",
        hero: "Where Premium Comfort Meets Smart Value",
        desc: "Modern boutique hotel designed for travelers who value comfort, atmosphere, and unforgettable experiences.",
        booking: "Book Now",
        exploreRoom: "Explore Room",
        coverBg: "/nps/nps-cover.jpg",
      },
      navbar: {
        hotelIcon: "NANEE Phra Singh Hotel",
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
        star: "4.7",
        guestRate: "196",
        guestLabel: "Guest Rating",
        image: "/dmn/de-manor-suit.png",
      },
      rooms: {
        title: "our rooms",
        label: "Choose Your Perfect Stay",
        reserve: "Reserve",
        room: [
          {
            roomName: "Superior King Size Room",
            image: "/nps/spk-room.jpg",
            price: "฿x,xxx / Night",
            roomDesc:
              "A cozy and modern space featuring a plush king-size bed and a private bathtub, perfect for solo travelers or couples seeking a smart, relaxing soak in style.",
            reserveBtn: "Reserve Room",
          },
          {
            roomName: "Deluxe King Size Room",
            image: "/nps/ks-room.jpg",
            price: "฿x,xxx / Night",
            roomDesc:
              "An upscale, spacious retreat boasting an ultra-comfortable king-size bed and a premium private bathtub, designed for those who appreciate extra room to unwind in luxury.",
            reserveBtn: "Reserve Room",
          },
          {
            roomName: "Superior Double Bed Room",
            image: "/nps/sdb-room.jpg",
            price: "฿x,xxx / Night",
            roomDesc:
              "A generously sized, family-friendly suite featuring two comfortable double beds and an ensuite bathroom, thoughtfully designed to provide space and comfort for the whole group.",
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
        hotelName: "NANEE Phra Singh Hotel",
        desc: "Luxury on budget hotel in Chiangmai",
        booking: "Booking",
        instragram: "Instragram",
        facebook: "Facebook",
      },
      contact: {
        email: "info@naneechiangmai.com",
        phone: "082 167 6339",
        location: `2/2 Singharat 1 Alley, - Si Phum Mueang Chiang Mai Chiang Mai TH 50200 NANEE Old CIty House`,
      },
    },
    th: {
      hero: {
        hotelName: "NANEE Phra Singh Hotel",
        hotelType: "โรงแรม",
        province: "เชียงใหม่",
        hero: "ความสบายระดับพรีเมียม ในราคาที่คุ้มค่า",
        desc: "โรงแรมบูติกสไตล์โมเดิร์น ออกแบบมาเพื่อนักเดินทางที่ให้ความสำคัญกับความสะดวกสบาย บรรยากาศที่ดี และประสบการณ์ที่น่าจดจำ",
        booking: "จองเลย",
        exploreRoom: "ดูห้องพัก",
        coverBg: "/nps/nps-cover.jpg",
      },
      navbar: {
        hotelIcon: "NANEE Phra Singh Hotel",
        room: "ห้องพัก",
        about: "เกี่ยวกับเรา",
        facilities: "สิ่งอำนวยความสะดวก",
        contact: "ติดต่อเรา",
        picture: "รูปภาพ",
      },
      about: {
        label: "เกี่ยวกับโรงแรม",
        title:
          "สัมผัสสิ่งที่ดีที่สุดของเชียงใหม่ ในบรรยากาศที่ได้รับการรีโนเวทอย่างมีระดับ",
        desc: "ตั้งอยู่ใกล้ใจกลางเมือง โรงแรมของเราผสมผสานดีไซน์โมเดิร์นมินิมอลเข้ากับการต้อนรับที่อบอุ่น เพื่อมอบประสบการณ์ที่ผ่อนคลายและน่าจดจำให้กับแขกทุกท่าน",
        roomAmount: "x",
        roomLabel: "ห้องพัก",
        star: "4.7",
        guestRate: "196",
        guestLabel: "คะแนนจากผู้เข้าพัก",
        image: "/dmn/de-manor-suit.png",
      },
      rooms: {
        title: "ห้องพักของเรา",
        label: "เลือกห้องพักที่เหมาะกับคุณ",
        reserve: "จองห้องพัก",
        room: [
          {
            roomName: "Superior King Size Room",
            image: "/nps/spk-room.jpg",
            price: "฿x,xxx / คืน",
            roomDesc:
              "พื้นที่พักผ่อนที่อบอุ่นและทันสมัย พร้อมเตียงคิงไซส์หนานุ่มและอ่างอาบน้ำส่วนตัว เหมาะสำหรับผู้เข้าพักคนเดียวหรือคู่รักที่มองหาความผ่อนคลายอย่างมีสไตล์",
            reserveBtn: "จองห้องนี้",
          },
          {
            roomName: "Deluxe King Size Room",
            image: "/nps/ks-room.jpg",
            price: "฿x,xxx / คืน",
            roomDesc:
              "ห้องพักระดับอัปสเกลที่กว้างขวาง โดดเด่นด้วยเตียงคิงไซส์ที่นอนสบายเป็นพิเศษและอ่างอาบน้ำส่วนตัวสุดพรีเมียม ออกแบบมาสำหรับผู้ที่ชอบพื้นที่กว้างขวางเพื่อการผ่อนคลายอย่างหรูหรา",
            reserveBtn: "จองห้องนี้",
          },
          {
            roomName: "Superior Double Bed Room",
            image: "/nps/sdb-room.jpg",
            price: "฿x,xxx / คืน",
            roomDesc:
              "ห้องพักขนาดใหญ่ เหมาะสำหรับครอบครัว มาพร้อมเตียงคู่ (Double Bed) สองเตียงนอนสบายและห้องน้ำในตัว ออกแบบมาอย่างใส่ใจเพื่อให้พื้นที่และความสะดวกสบายสำหรับกลุ่มของคุณ",
            reserveBtn: "จองห้องนี้",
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
          title: "บริการ Wi-Fi ในห้องพัก",
          icon: <IoWifi />,
        },
        {
          title: "สระว่ายน้ำ",
          icon: <FaSwimmer />,
        },
      ],
      cta: {
        label: "จองห้องพักเลย",
        title: "จองห้องพักในฝันของคุณวันนี้",
        desc: "เพลิดเพลินกับประสบการณ์สุดพิเศษที่ออกแบบมาเพื่อการพักผ่อนที่สมบูรณ์แบบของคุณ",
        reserveBtn: "จองเลย",
      },
      footer: {
        hotelName: "NANEE Phra Singh Hotel",
        desc: "โรงแรมหรูในราคาประหยัด ใจกลางเชียงใหม่",
        booking: "การจองห้องพัก",
        instragram: "Instagram", // Fixed typo from 'Instragram' to standard 'Instagram'
        facebook: "Facebook",
      },
      contact: {
        email: "info@naneechiangmai.com",
        phone: "082 167 6339",
        location: `2/2 ซอย สิงหราช 1 - ตำบล ศรีภูมิ อำเภอ เมืองเชียงใหม่ เชียงใหม่ 50200 นานี โอลด์ ซิตี้ เฮ้าส์`,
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
