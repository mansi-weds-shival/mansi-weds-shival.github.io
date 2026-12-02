/* =====================================================================
   ✏️  EDIT THIS FILE — almost everything you'll want to change is here.
   Names, dates, venues, events, RSVP sheet link, images.
   You don't need to touch the HTML/CSS/JS for normal updates.
   ===================================================================== */

window.WEDDING = {

  /* ---------- The couple ---------- */
  bride: "Mansi",
  groom: "Shival",
  groomFirst: false,        // card prints "मानसी संग शिवाल", so bride first
  initials: "",             // wax seal on the envelope; "" → "M&S"

  /* ---------- Families (from the card) ---------- */
  brideFamily: "D/o Shri Naval Kishore Singh & Smt. Sharda Singh Chandel · Gram Risda, Distt. Bilaspur (C.G.)",
  groomFamily: "S/o Shri Chhailbihari Singh & Smt. Alka Singh · Gram Mahant, Distt. Janjgir-Champa (C.G.)",

  /* ---------- Big picture ---------- */
  blessing: "॥ श्री गणेशाय नमः ॥",            // tiny line at the very top ("" to hide)
  headline: "SHUBH VIVAH",
  tagline: "our Ninni is marrying her fauji!",  // handwritten line above the names
  dateText: "10 – 12 December 2026",
  cityText: "Risda, Bilaspur",
  // Countdown target (IST). Change the time once the lagna/muhurat is fixed.
  countdownTo: "2026-12-12T00:00:00+05:30",
  hashtag: "",                               // e.g. "#MansiKaFauji" — "" hides it

  invitationText:
    "With the boundless grace of Maa Shakti Dai and the blessings of our ancestors, " +
    "the Chandel family joyfully invites you and your family to the " +
    "Parinay Sutra Bandhan of our daughter Mansi (Ninni) with Shival.\n" +
    "Please bless the couple with your presence.",

  /* ---------- Images ----------
     Drop files into /assets and put their paths here.
     If a file is missing, a hand-drawn illustration shows instead.        */
  gifs: {
    hero: "assets/hero.png",       // chibi couple (Gemini)
    footer: "assets/footer.jpg",   // optional; a fauji beret drawing shows if missing
    thanks: "assets/rsvp-thanks.jpg", // optional; shown after an RSVP
  },
  heroPhotoCaption: "Mansi & her fauji ♥",

  /* ---------- Events ----------
     date:  "YYYY-MM-DD"     start/end: "HH:MM" (24-hour, "" if not fixed)
     With a date but no time, "Add to calendar" makes an all-day entry.
     art: mandap | haldi | sangeet | phere | baraat | fauji | bouquet
     accent: the colour splash behind the drawing                          */
  events: [
    {
      name: "Mandap",
      native: "मंडपाच्छादन",
      art: "mandap",
      accent: "#2F7D5B",
      note: "the mandap goes up — Margashirsha Shukla Paksha 1",
      date: "2026-12-10", start: "", end: "",
      venue: "Chandel Niwas, Gram Risda",
      address: "Distt. Bilaspur, Chhattisgarh",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Risda+Bilaspur+Chhattisgarh",
    },
    {
      name: "Devpujan & Haldi",
      native: "देवपूजन, हरिद्रालेपन, मातृकापूजन",
      art: "haldi",
      accent: "#E9A825",
      note: "prayers to the family deities, haldi & matrika pujan",
      date: "2026-12-11", start: "", end: "",
      venue: "Chandel Niwas, Gram Risda",
      address: "Distt. Bilaspur, Chhattisgarh",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Risda+Bilaspur+Chhattisgarh",
    },
    {
      name: "Sangeet",
      native: "संगीत",
      art: "sangeet",
      accent: "#C8326B",
      note: "dholak, dance & a lot of noise",
      date: "2026-12-11", start: "", end: "",
      venue: "Chandel Niwas, Gram Risda",
      address: "Distt. Bilaspur, Chhattisgarh",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Risda+Bilaspur+Chhattisgarh",
    },
    {
      name: "Baraat & Panigrahan",
      native: "बारात स्वागत एवं पाणिग्रहण",
      art: "phere",
      accent: "#C62F2F",
      note: "the fauji's baraat marches in · pheras in the shubh lagna",
      date: "2026-12-12", start: "", end: "",
      timeText: "",            // e.g. "Shubh lagna at 9:30 PM"
      venue: "Chandel Niwas, Gram Risda",
      address: "Distt. Bilaspur, Chhattisgarh",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Risda+Bilaspur+Chhattisgarh",
    },
  ],

  /* ---------- RSVP ----------
     Every reply is saved as a new row in YOUR Google Sheet.
     Set-up (once): see rsvp-google-sheet.gs and paste the web-app URL below.
     Until then the form politely says RSVPs aren't open yet.               */
  rsvp: {
    googleSheetUrl: "https://script.google.com/macros/s/AKfycbxmgTnTgyRao9gdoaIw34OvpfHEOm2NG_FytFAmMz5wPywdhDpTi2BsU_b5-THrU1T4/exec",
    deadline: "",             // e.g. "8 December 2026" — "" shows no deadline
    sides: ["Bride's side", "Groom's side"],   // [] hides this question
    maxGuests: 10,
    askFood: false,           // true → Veg / Non-veg question
  },

  footerNote: "milan hai parivaron ka, rasm hai khushiyan manane ka — hum sabko intezaar aapke aane ka",
};
