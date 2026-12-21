// ───────────────────────────────────────────────────────────────
//  REELS  —  your vertical (9:16) videos, like Instagram reels.
//
//  HOW TO ADD YOURS LATER
//  1. Put your video files in  /public/reels/  (e.g. public/reels/biryani.mp4)
//     or host them anywhere and paste the direct .mp4 link.
//  2. Add / replace an entry below:
//       { id: "biryani", title: "Matka cracking", src: "/reels/biryani.mp4",
//         poster: "/reels/biryani.jpg", caption: "Cracked open at the table" }
//  3. Entries with an empty `src` show a glowing "coming soon" card.
//
//  Tip: export reels at 1080×1920, H.264 .mp4, under ~10 MB each for fast loading.
//  The first three below are SAMPLE stock clips — delete or replace them.
// ───────────────────────────────────────────────────────────────

export interface Reel {
  id: string;
  title: string;
  caption: string;
  src: string;
  poster?: string;
}

export const reels: Reel[] = [
  {
    id: "wok-fire",
    title: "Wok on fire",
    caption: "Sample reel — replace with your own.",
    src: "https://videos.pexels.com/video-files/34804760/14757065_1080_1920_30fps.mp4",
    poster:
      "https://images.pexels.com/videos/34804760/food-making-industrial-kitchen-professional-dining-professional-kitchen-34804760.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=506",
  },
  {
    id: "noodle-toss",
    title: "The noodle toss",
    caption: "Sample reel — replace with your own.",
    src: "https://videos.pexels.com/video-files/34711974/14713479_1080_1920_30fps.mp4",
    poster:
      "https://images.pexels.com/videos/34711974/pexels-photo-34711974.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=506",
  },
  {
    id: "steam-basket",
    title: "Steam & bamboo",
    caption: "Sample reel — replace with your own.",
    src: "https://videos.pexels.com/video-files/8094305/8094305-hd_1080_1920_25fps.mp4",
    poster:
      "https://images.pexels.com/videos/8094305/antique-ash-asian-bamboo-8094305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=506",
  },
  { id: "slot-4", title: "Matka biryani reveal", caption: "Your reel goes here", src: "" },
  { id: "slot-5", title: "Boba pour", caption: "Your reel goes here", src: "" },
  { id: "slot-6", title: "Garden at night", caption: "Your reel goes here", src: "" },
];
