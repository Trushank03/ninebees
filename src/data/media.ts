// Central place for all imagery. Swap any URL with your own photo
// (e.g. put files in /public/images and use "/images/your-photo.jpg").

const px = (id: number, w = 1400, ext: "jpeg" | "png" = "jpeg") =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&w=${w}`;

export const img = {
  // ambience
  gardenLights: px(9843184, 1920),
  gardenLightsSm: px(9843184, 900),
  nightGarden: px(30665054, 1600),
  outdoorGlow: px(14513890, 1600),
  dinnerParty: px(5638815, 1600),
  celebrate: px(5881726, 1400),
  dessertParty: px(7221389, 1400),
  tableToast: px(6954056, 1400),
  honeycomb: px(20012002, 1400),
  honeyGold: px(32489540, 1200),

  // food
  biryaniMatka: px(16229982, 1200),
  biryaniHandi: px(15059053, 1200),
  biryaniClay: px(34159106, 1200),
  biryaniPlate: px(28674660, 1200),
  momos: px(41076505, 1200),
  momosSteam: px(41076413, 1200),
  momosPlate: px(33670191, 1000),
  momosGreasy: px(18803177, 1200),
  wokFlame: px(3054690, 1400),
  chowmein: px(34170982, 1000),
  hakka: px(34170981, 1000),
  kebabFlame: px(36879455, 1400),
  tikkaSkewers: px(41087881, 1200),
  grillSmoke: px(39059254, 1200),
  boba: px(6412836, 1000),
  bobaDark: px(11160112, 1000),
  bobaCups: px(12940112, 1000),
  paneerSkewers: px(33430558, 1200),
  paneerTikka: px(20395267, 1200),
  paneerSkillet: px(33430556, 1200),
  chilliChicken: px(28674534, 1200),
  manchurian: px(29631426, 1200),
  manchurianDry: px(28674547, 1200),
  thali: px(32797056, 1200),
  thaliNaan: px(29148133, 1200),
};

export const video = {
  // 10s, 1080p wok fire loop — used in the "cooked at the speed of fire" band
  wok: "https://videos.pexels.com/video-files/41420472/17759384_1920_1080_24fps.mp4",
};

export const contact = {
  phoneDisplay: "+91 73040 09609",
  phoneTel: "+917304009609",
  whatsapp: "917304009609",
  address:
    "Shanti Garden, Lodha Casa Rio Gold Rd, Maduban Society, Nilje Gaon, Dombivli East, Thane, Maharashtra 421204",
  short: "Shanti Garden, Lodha Casa Rio Gold Rd, Dombivli East",
  plus: "534H+9M Kalyan, Maharashtra",
  mapsUrl:
    "https://www.google.com/maps/place/Nine+Bees+%26+Co./@19.1559,73.0791,17z/data=!4m15!1m8!3m7!1s0x3be7958ef72d8707:0x84bf6ab96e280b08!2sDombivli,+Kalyan,+Maharashtra!3b1!8m2!3d19.2149032!4d73.0908247!16zL20vMDN2eXp2!3m5!1s0x3be7bf54ba9c06fd:0x3b61ca69fd6ddaad!8m2!3d19.1558764!4d73.0791254!16s%2Fg%2F11ts08gsk4?hl=en",
  embed: "https://maps.google.com/maps?q=19.1558764,73.0791254&z=16&output=embed",
};

export const nav = [
  { to: "/", label: "Home", img: img.gardenLightsSm },
  { to: "/menu", label: "The Menu", img: img.biryaniMatka },
  { to: "/gallery", label: "Moments", img: img.kebabFlame },
  { to: "/events", label: "Celebrate", img: img.dinnerParty },
  { to: "/story", label: "The Hive", img: img.honeycomb },
  { to: "/reserve", label: "Reserve", img: img.nightGarden },
];
