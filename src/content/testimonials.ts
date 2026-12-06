// Verified buyer reviews from fiverr.com/moiz54, quoted word for word.
// Long reviews are shortened with "…", never reworded.
export type Testimonial = {
  quote: string;
  author: string;
  country: string;
  platform: string;
  duration: string;
  /** A short line from the quote itself, shown large in the carousel. */
  highlight?: string;
};

export const fiverrProfile = {
  rating: 5.0,
  reviews: 2369,
  fiveStar: 2296,
  url: "https://www.fiverr.com/moiz54",
  scores: [
    { label: "Seller communication", value: 5 },
    { label: "Quality of delivery", value: 5 },
    { label: "Value of delivery", value: 5 },
  ],
} as const;

export const testimonials: Testimonial[] = [
  {
    author: "zeroliftjunk",
    country: "United States",
    platform: "Squarespace",
    duration: "8 days",
    highlight: "He consistently messaged me back within 5 minutes of any inquiry I had.",
    quote:
      "As someone starting a new business with very little website expertise I found Abdul to be the perfect person to work with. The website quality itself was great, and I expected as such from seeing Abdul's other reviews. But what really stuck out to me about the website was actually the service that Abdul provided. He consistently messaged me back within 5 minutes of any inquiry I had. He was proactive in making revisions, of which I requested 5 total and he did exactly what I wanted.",
  },
  {
    author: "kidzplaystl",
    country: "United States",
    platform: "Squarespace",
    duration: "13 days",
    highlight: "Abdul truly brought that vision to life.",
    quote:
      "Abdul has been absolutely incredible to work with! As the owner of Kidz Play STL, a luxury children’s event and experience company, I had a very specific vision for my new website. I wanted something sophisticated, modern, elevated, and unlike anything else in my industry, and Abdul truly brought that vision to life. … his attention to detail, patience, and professionalism have been exceptional.",
  },
  {
    author: "xbpoints",
    country: "United States",
    platform: "Squarespace",
    duration: "3 weeks",
    highlight: "Abdul exceeded my expectations.",
    quote:
      "Working with Abdul was an extremely positive experience. I had a website and I wanted to improve the quality, professionalism and overall tone of the site. Abdul exceeded my expectations. He took the website and made it a quality that I am proud to share with my clients and potential clients. … He is prompt and made delivery when he said he would. 10/10.",
  },
  {
    author: "umbrellatemple",
    country: "Australia",
    platform: "Squarespace",
    duration: "2 weeks",
    highlight: "We will use Abdul again and will be referring him to our other businesses.",
    quote:
      "We used Abdul to re model our website, he was exceptionally professional and met our companies requirements. He has a great understanding of what our company was looking for in a website and he captured the feel we where after. We will use Abdul again and will be referring him to our other businesses who need professional work completed.",
  },
  {
    author: "thipphavanh",
    country: "France",
    platform: "Squarespace",
    duration: "6 weeks",
    highlight: "It stands out from the generic template where you just replace pictures and text.",
    quote:
      "I used to build my own website but I really needed a professional look this time. And this is exactly what I got. my project was complex but everything had been tailored to my brand identity. It stands out from the generic template where you just replace pictures and text. … He went above and beyond to satisfy my requests …",
  },
];
