// Google reputation data.
//
// The overall Google rating is shown (as plain text, on the homepage and in
// the hero) only when all four are confirmed by the client: the rating, the
// number of ratings, the date it was checked (YYYY-MM-DD) and the Google
// Business Profile link. Until then no rating figure is shown at all.
// Never add Review or AggregateRating structured data for Health Cross.
//
// `searchUrl` is a Google Maps search for the organization's published name
// and address, used for the "Find us on Google" button until `profileUrl`
// is supplied.
//
// CMS note: see CMS Integration Points documentation for the future
// "Google Reviews" collection shape.
export const googleRatingSummary = {
  rating: null, // e.g. 4.9, as shown on the Google profile
  outOf: 5,
  ratingCount: null, // e.g. 87
  checkedOn: "", // e.g. "2027-01-05"
  profileUrl: "", // the Google Business Profile link
  searchUrl:
    "https://www.google.com/maps/search/?api=1&query=Health+Cross+Organization+68%2F44+Jessore+Road+Kolkata",
};

// The confirmed rating, or null while any of its four parts is missing.
export const confirmedGoogleRating = () => {
  const { rating, outOf, ratingCount, checkedOn, profileUrl } = googleRatingSummary;
  return typeof rating === "number" && ratingCount > 0 && checkedOn && profileUrl
    ? { rating, outOf, ratingCount, checkedOn, profileUrl }
    : null;
};

// Real Google reviews supplied by the client. Text is reproduced as given,
// with only light punctuation/capitalization cleanup for readability — no
// wording added or reworded; nothing is invented. Long reviews can be added
// in full — the card clamps the text to 4 lines with an ellipsis (the full
// text shows on hover). Add further reviews here as the client supplies them.
export const googleReviews = [
  {
    name: "Soumya Dey",
    rating: 5,
    text: "I had a wonderful experience with this home healthcare service. The staff were extremely professional, caring, supportive, and attentive throughout the entire process. They provide excellent home healthcare service with professional, caring, and well-trained staff. They provide comprehensive services, including nursing care, post-surgical care, wound dressing, medication assistance, vital signs monitoring, elderly care, and personal assistance for patients. The staff are punctual, polite, compassionate, and attentive to every patient's needs. Their dedication, cooperative management, and quality of service make home recovery much easier and more comfortable. Truly satisfied with their service. Highly recommended to anyone looking for reliable and compassionate healthcare at home.",
    date: "",
    source: "Google",
  },
  {
    name: "Paramita Sarkar",
    rating: 5,
    text: "Exceptional medical care with compassion and dedication. We are deeply grateful to Dr. Ashik Ikbal and Dr. Inayat Kabir for the outstanding care given to my 83-year-old aunt. They provide almost hospital-level medical care right at home, with remarkable attention and support—even in the middle of the night when help is needed. For elderly patients and their families, such dedication is truly priceless. A friend in need is a friend indeed. Thank you for always being there when we need you most. ❤️",
    date: "",
    source: "Google",
  },
  {
    name: "Dipwanita Chatterjee",
    rating: 5,
    text: "Dr. Iqbal is a truly genuine and compassionate doctor. He has been taking wonderful care of my elderly parents with immense patience, kindness, and dedication. He always listens carefully and never recommends unnecessary treatments. We are deeply grateful and highly recommend him.",
    date: "",
    source: "Google",
  },
  {
    name: "Kunal Singh",
    rating: 5,
    text: "We have been taking their services for a while now, mostly injections and some medications. Anupam Sasmal, and Health Cross overall, are always reasonable, accommodating, proactive, and helpful, especially given that they come to my house and gets it done.",
    date: "2 months ago",
    source: "Google",
  },
  {
    name: "Abhinoy Mondal",
    rating: 5,
    text: "I'm very happy this organisation is very helpful. Late night service. Thank you Health Cross. Keep grow up. All the best.",
    date: "",
    source: "Google",
  },
  {
    name: "Soumya Sarkar",
    rating: 5,
    text: "Compassionate service when we needed it most. Despite it being midnight, the team responded promptly — Dr. Kabir visited and provided excellent care. They followed up the next day with a BiPAP machine, training the family to use it. Special thanks to Dr. Ashik Ikbal and team. Highly recommended! ❤️",
    date: "",
    source: "Google",
  },
];
