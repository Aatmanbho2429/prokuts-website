import type { App } from "@/components/apps";
import type { scenes } from "@/components/scenes/scenes";

export type Service = {
  id: keyof typeof scenes;
  name: string;
  /** One line for the home page. */
  short: string;
  heading: string;
  tagline: string;
  body: string[];
  gets: string[];
  price?: string;
  apps: App[];
};

export const services: Service[] = [
  {
    id: "youtube",
    name: "YouTube video editing",
    short:
      "We edit long videos, YouTube Shorts, vlogs and podcasts, and we cut them to hold attention from the first second.",
    heading: "YouTube video editing",
    tagline: "You film. We handle the timeline.",
    body: [
      "Send us your raw clips and we turn them into a video that is ready to upload. We edit talking-head videos, vlogs, podcasts, tutorials, gaming videos and YouTube Shorts. We follow the style of your channel, so every video still feels like yours.",
    ],
    gets: [
      "Full edit with clean cuts and steady pacing",
      "Sound clean-up, background music and effects",
      "Colour correction and colour grading",
      "Titles, captions and motion graphics",
      "Files sized for YouTube, Shorts and Instagram Reels",
    ],
    price: "₹2,500 per video",
    apps: ["premiere", "resolve", "afterEffects"],
  },
  {
    id: "logo",
    name: "Logo design",
    short: "We design logos that stay clear even at the size of a profile picture.",
    heading: "Logo design",
    tagline: "Most people will see your logo as a tiny circle. We design for that first.",
    body: [
      "Tell us your name, what you do and a few logos you like. We design several ideas and you pick one. Then we refine it until it works on a profile picture, a shop sign and a visiting card.",
    ],
    gets: [
      "Custom logo designs to choose from",
      "Colour, black and white versions",
      "YouTube channel logo and WhatsApp profile sizes",
      "PNG with a clear background and a file for printing",
    ],
    apps: ["photoshop"],
  },
  {
    id: "poster",
    name: "Banner and poster design",
    short: "We design channel banners, shop banners and event posters that people can read from across the road.",
    heading: "Banner and poster design",
    tagline: "A banner gets one glance. We make sure the right words win it.",
    body: [
      "We design YouTube banners, shop banners, flex banners, standees and event posters. Tell us the size and where it will hang, and we make the words big enough to read from there.",
    ],
    gets: [
      "Artwork in the exact size you need",
      "Print-ready PDF for your flex or poster printer",
      "JPG or PNG version to share online",
      "YouTube banner checked on phone, laptop and TV",
    ],
    apps: ["photoshop"],
  },
  {
    id: "ad",
    name: "Ad post design",
    short: "We design Instagram and Facebook posts that make one offer and make it clearly.",
    heading: "Ad post design",
    tagline: "One post, one offer, one thing to tap.",
    body: [
      "We design social media posts for Instagram and Facebook that put your offer first and still look like your brand. We make single posts, carousels, stories and festival posts. Send us a product photo and the deal, and we can write the headline too.",
    ],
    gets: [
      "Instagram post design in post, story and ad sizes",
      "Facebook ad designs that are ready to run",
      "Headline and button text",
      "Festival, sale and launch posts",
    ],
    apps: ["photoshop"],
  },
  {
    id: "wedding",
    name: "Wedding videos and cards",
    short: "We make wedding cards and invitation videos.",
    heading: "Wedding videos and wedding card design",
    tagline: "From the first WhatsApp invite to the film you watch on your anniversary.",
    body: [
      "Looking for a wedding card maker? We make the card for you. Send us your names, dates, venues and a photo, and we design your wedding card and wedding invitation video. You do not need an app or a template.",
      "We also edit your wedding footage into a full film, a highlight video and short clips for Instagram. When we make the card and the video together, both share the same colours and lettering.",
    ],
    gets: [
      "Wedding video editing: full film and highlights",
      "Wedding invitation video for WhatsApp",
      "Save the date video",
      "Printed wedding card design, ready for your printer",
      "Digital wedding card with photo and names",
      "Separate invites for haldi, mehendi, sangeet and reception",
    ],
    apps: ["photoshop", "afterEffects", "premiere", "resolve"],
  },
  {
    id: "animation",
    name: "Animated videos",
    short: "We make 2D animation and motion graphics for ideas a camera cannot film.",
    heading: "Animated videos and motion graphics",
    tagline: "Some ideas are easier to draw than to film.",
    body: [
      "We make animated explainer videos for a product, a process or a story. We also make logo animations, YouTube intros and end screens. We start with the script and sketches, you approve them, and then we animate.",
    ],
    gets: [
      "Help with the script",
      "Storyboard to approve first",
      "2D animation and motion graphics",
      "Music and sound effects",
      "Versions for YouTube, Instagram and your website",
    ],
    apps: ["afterEffects", "photoshop", "premiere"],
  },
  {
    id: "website",
    name: "Website design",
    short: "We design simple, quick websites that show your work and let people book you.",
    heading: "Website design for small businesses and creators",
    tagline: "A good website answers three questions: what you do, why you, and how to book.",
    body: [
      "We plan every page for the phone first, whether you need a portfolio, a landing page or a full business website. We take care of the layout, the graphics and the booking or contact form, all in the style of your brand.",
    ],
    gets: [
      "Page designs for phone and laptop",
      "Banners, icons and images in your brand style",
      "Contact or booking form",
      "Page titles and descriptions for Google",
    ],
    apps: ["photoshop"],
  },
];

/** Choices in the booking form. */
export const choices = [
  "YouTube video editing",
  "Logo",
  "Banner or poster",
  "Ad posts",
  "Wedding video or card",
  "Animated video",
  "Website",
  "Not sure yet",
];
