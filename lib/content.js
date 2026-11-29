// All copy, prices and contact details live here — edit this file, not the components.
import ps5Digital from "@/public/images/ps5-digital.png";
import xbox from "@/public/images/xbox.png";
import nswitch from "@/public/images/switch.png";
import racing from "@/public/images/racing.jpg";

// TODO: replace placeholders with the café's real details.
export const contact = {
  address: "Cheriya Kumbalam Kuttiady, Kozhikode, 673508",
  phone: "+91 ",
  phoneHref: "tel:+910000000000",
  whatsapp: "https://wa.me/910000000000",
  maps: "https://maps.google.com/?q=123+Your+Street",
  hours: [
    ["Mon – Thu", "11 AM – 11 PM"],
    ["Fri – Sat", "11 AM – 2 AM"],
    ["Sunday", "10 AM – 12 AM"],
  ],
};

export const navLinks = [
  ["Setups", "#setups"],
  ["Pricing", "#pricing"],
  ["Games", "#games"],
  ["Visit", "#visit"],
];

export const heroSpecs = ["4K · 120Hz screens", "DualSense haptics", "Pro headsets", "Couch co-op for 4"];

export const lineup = [
  { name: "PlayStation 5", tag: "The main event", count: "10 stations", img: ps5Digital, glow: "#3d7bff", text: "The latest exclusives, DualSense haptics and loads so fast you'll forget what a loading screen was." },
  { name: "Xbox Series X", tag: "Game Pass loaded", count: "4 stations", img: xbox, glow: "#2bd46b", text: "Hundreds of titles ready to go. Pick anything, play anything, no downloads." },
  { name: "Nintendo Switch", tag: "Party mode", count: "4 stations", img: nswitch, glow: "#ff4d4d", text: "Mario Kart nights, Smash brackets and couch co-op chaos for the whole squad." },
  { name: "Racing rigs", tag: "Full send", count: "2 rigs", img: racing, glow: "#ff8a3d", photo: true, text: "Bucket seats, force-feedback wheels and pedals. Weekly lap-time leaderboard." },
];

// Words prefixed with * get the sunset gradient.
export const manifesto = "No downloads. No setup. No one telling you it's *bedtime. Just *big *screens, loud speakers and your whole *squad on the couch.";

export const plans = [
  { name: "Quick match", price: "₹150", unit: "per hour", perks: ["Any console", "Up to 4 players", "Walk-ins welcome"] },
  { name: "Squad night", price: "₹500", unit: "4 hours", perks: ["Any console", "Soft drinks for the squad", "Reserved station"], hot: true },
  { name: "Racing rig", price: "₹250", unit: "per hour", perks: ["Wheel, pedals, bucket seat", "Single player", "Leaderboard entry"] },
];

export const games = ["GTA VI", "EA Sports FC", "Spider-Man 2", "Tekken 8", "Gran Turismo 7", "Mario Kart 8", "Call of Duty", "Elden Ring", "Mortal Kombat 1", "Forza Horizon 5", "It Takes Two", "NBA 2K"];

// Image licences: CC BY-SA requires this credit; Unsplash credits are courtesy.
export const credits = [
  ["PS5", "Howardcorn33", "CC0", "https://commons.wikimedia.org/wiki/File:Black_and_white_Playstation_5_base_edition_with_controller.png"],
  ["PS5 Digital", "Wfrmsf", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:PS5DigitalEdition.png"],
  ["DualSense (background removed)", "Alex Cochrane", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Playstation_DualSense_Controller.png"],
  ["Xbox (cut out)", "Billy Freeman", "Unsplash", "https://unsplash.com/photos/DPOdCl4bGJU"],
  ["Switch (cut out)", "Yasin Hasan", "Unsplash", "https://unsplash.com/photos/PU1uYnZrAL0"],
  ["Racing rig", "Pro Motion Media", "Unsplash", "https://unsplash.com/photos/Uzslqwn0buU"],
  ["Arcade", "Mustafa Fatemi", "Unsplash", "https://unsplash.com/photos/dZadLEoaQGg"],
  ["Storefront", "LISK OBE", "Unsplash", "https://unsplash.com/photos/2wl8z4HjQYg"],
];
