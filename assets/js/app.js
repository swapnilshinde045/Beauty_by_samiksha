/* =====================================================================
   BEAUTY BY SAMIKSHA — EDITORIAL × SURREAL × VICTORIAN × MINIMALIST JS
   - Exact Instagram: @beauty_by_samiksha__
   - Apothecary Service Ledger renderer (13 exact poster services)
   - Live EN / मराठी bilingual switcher
   - Surreal brass cursor halo & smooth scroll reveal
   - Pre-filled WhatsApp booking (+91 9325769158)
   ===================================================================== */

(() => {
  const WHATSAPP_NUMBER = "919325769158";

  const SERVICES = [
    { id: "threading", num: "01", cat: "skin", name: { en: "Threading", mr: "थ्रेडिंग" }, desc: { en: "Precision eyebrow shaping and gentle facial threading tailored to highlight natural symmetry.", mr: "चेहऱ्याच्या नैसर्गिक सौंदर्याला शोभेल असे अचूक व सौम्य आयब्रो थ्रेडिंग." }, duration: "15 min" },
    { id: "waxing", num: "02", cat: "skin", name: { en: "Waxing", mr: "वॅक्सिंग" }, desc: { en: "Hygienic, smooth, skin-soothing waxing using gentle formulations for lasting softness.", mr: "मऊ, स्वच्छ व चमकदार त्वचेसाठी सौम्य आणि सुरक्षित वॅक्सिंग सेवा." }, duration: "30–45 min" },
    { id: "facial", num: "03", cat: "skin", name: { en: "Facial", mr: "फेशियल" }, desc: { en: "Deep cleansing, hydrating, and bridal glow facials customized for radiant skin.", mr: "तुमच्या त्वचेनुसार खोल स्वच्छता आणि नैसर्गिक तेज देणारे खास फेशियल." }, duration: "45–60 min" },
    { id: "mani-pedi", num: "04", cat: "art", name: { en: "Manicure / Pedicure", mr: "मॅनिक्युअर / पेडिक्युअर" }, desc: { en: "Relaxing soak, exfoliation, massage, and nail grooming for soft hands and feet.", mr: "हात आणि पायांची विशेष निगा, स्क्रब व मसाजसह आरामदायी सेवा." }, duration: "45–60 min" },
    { id: "hair-body-spa", num: "05", cat: "hair", name: { en: "Hair Spa / Body Spa", mr: "हेअर स्पा / बॉडी स्पा" }, desc: { en: "Nourishing deep-conditioning hair spa and calming body spa rituals.", mr: "केसांना पोषण आणि मनाला शांतता देणारे रिलॅक्सिंग हेअर व बॉडी स्पा." }, duration: "60 min" },
    { id: "hair-cut", num: "06", cat: "hair", name: { en: "Hair Cut", mr: "हेअर कट" }, desc: { en: "Flattering, face-framing haircuts — from classic trims to layered silhouettes.", mr: "तुमच्या व्यक्तिमत्त्वाला व चेहऱ्याला शोभणारा आधुनिक व आकर्षक हेअर कट." }, duration: "30–40 min" },
    { id: "straightening", num: "07", cat: "hair", name: { en: "Permanent Hair Straightening", mr: "पर्मनंट हेअर स्ट्रेटनिंग" }, desc: { en: "Sleek, frizz-free, silky straight hair results crafted with protective care.", mr: "लांबसडक, मऊ व चमकदार केसांसाठी सुरक्षित पर्मनंट हेअर स्ट्रेटनिंग." }, duration: "3–4 hrs" },
    { id: "highlights", num: "08", cat: "hair", name: { en: "Hair Highlights", mr: "हेअर हायलाईट्स" }, desc: { en: "Soft caramel, honey, and dimensional highlights that brighten your look naturally.", mr: "केसांना स्टायलिश आणि आकर्षक लूक देणारे सुंदर कलर हायलाईट्स." }, duration: "2–3 hrs" },
    { id: "bridal-makeup", num: "09", cat: "makeup", name: { en: "Bridal Makeup", mr: "ब्रायडल मेकअप" }, desc: { en: "Signature Maharashtrian & modern bridal transformations crafted to glow all day.", mr: "तुमच्या लग्नसोहळ्यासाठी शाही, नैसर्गिक व दिवसभर टिकणारा ब्रायडल मेकअप." }, duration: "2.5–3 hrs" },
    { id: "3d-hd-makeup", num: "10", cat: "makeup", name: { en: "3D / HD Makeup", mr: "3D / HD मेकअप" }, desc: { en: "Flawless, camera-ready 3D & HD makeup with featherlight finish for every celebration.", mr: "फोटोग्राफीसाठी परफेक्ट आणि अत्यंत नैसर्गिक फिनिश देणारा 3D / HD मेकअप." }, duration: "1.5–2 hrs" },
    { id: "hair-styling", num: "11", cat: "hair", name: { en: "Hair Styling", mr: "हेअर स्टायलिंग" }, desc: { en: "Traditional floral gajra updos, soft waves, curls, and festive hairdos.", mr: "पारंपरिक गजरा अंबाडा, सॉफ्ट कर्ल्स आणि लग्न/पार्टीसाठी खास हेअर स्टायलिंग." }, duration: "45–60 min" },
    { id: "nail-art", num: "12", cat: "art", name: { en: "Nail Art", mr: "नेल आर्ट" }, desc: { en: "Elegant bridal, floral, pearl, and glossy minimalist nail art designs.", mr: "लग्न आणि सणांसाठी आकर्षक, नाजूक आणि ट्रेंडी नेल आर्ट डिझाइन्स." }, duration: "45–75 min" },
    { id: "mehndi", num: "13", cat: "art", name: { en: "Mehndi", mr: "मेहंदी" }, desc: { en: "Rich, intricate traditional bridal and festive mehndi for auspicious dark stain.", mr: "लग्नसोहळा व सणांसाठी सुबक, पारंपरिक आणि गडद रंगाची सुंदर मेहंदी." }, duration: "By design" }
  ];

  const I18N = {
    en: {
      brandSub: "Bajajnagar · CSN",
      navStory: "Story",
      navSignature: "Signature",
      navServices: "Ledger",
      navBridal: "Bridal",
      navGallery: "Plates",
      navVisit: "Visit",
      navBook: "Reserve",
      heroTagline: "Special Care for Your Beauty...",
      heroTitle: 'An Atelier of<br /><em>Grace &amp; Stillness.</em><span class="hero-roman-sub">Beauty by Samiksha · Est. Bajajnagar</span>',
      heroLead: "A quiet sanctuary at Disha Vrundhavan society near Bhondave Patil PB School, Bajajnagar — where Victorian elegance, surreal editorial artistry, and personal care unite for your skin, hair, and bridal story.",
      heroCtaPrimary: "Reserve Your Visit",
      heroCtaSecondary: "Explore Service Ledger",
      heroStripCallLabel: "Concierge",
      heroStripInstaLabel: "Instagram",
      heroStripLocLabel: "Atelier",
      heroStripLocVal: "Bajajnagar, CSN",
      storyEyebrow: "Chapter I · Chronicle",
      storyTitle: "Crafted with <em>Calm Care</em> &amp; Poise",
      storyQuote: "“Our special care for your beauty...”",
      storyP1: "Every visit to Beauty by Samiksha begins with quiet attention — understanding your skin, your hair texture, and the occasion you are celebrating. Nestled at Disha Vrundhavan society near Bhondave Patil PB School in Bajajnagar, our parlour is designed to feel calm, hygienic, and timeless.",
      storyP2: "Whether it is a gentle threading session, a restorative facial, glossy hair highlights, or your dream 3D/HD bridal transformation with traditional mehndi and nail art, Samiksha brings warmth and precision to every detail.",
      pillar1Title: "13 Services",
      pillar1Sub: "Skin, Hair, Spa & Bridal",
      pillar2Title: "Pure Hygiene",
      pillar2Sub: "Gentle, Skin-First Care",
      pillar3Title: "3D / HD",
      pillar3Sub: "Bridal Studio Craft",
      sigEyebrow: "Chapter II · Triptych",
      sigTitle: "Our Three <em>Signature</em> Rituals",
      sigSub: "Inspired by the featured highlights of our studio — precision shaping, luminous makeup, and restorative skin care.",
      sig1Badge: "Threading",
      sig1Title: "Precision Threading",
      sig1Desc: "Clean, symmetrical brow sculpting and gentle facial threading tailored to frame your natural features.",
      sig2Badge: "Makeup",
      sig2Title: "Bridal & HD Makeup",
      sig2Desc: "Radiant, sweat-resistant 3D/HD bridal artistry designed to photograph effortlessly in every light.",
      sig3Badge: "Facial",
      sig3Title: "Botanical Glow Facial",
      sig3Desc: "Deep cleansing, hydrating, and brightening treatments curated for luminous, event-ready skin.",
      btnBookThis: "Add to Booking",
      srvEyebrow: "Chapter III · Services",
      srvTitle: "The Service <em>Ledger</em>",
      srvSub: "Select one or more rituals to compose your personalized WhatsApp appointment request.",
      filterAll: "All Services (13)",
      filterSkin: "Skin & Care",
      filterHair: "Hair Studio",
      filterMakeup: "Makeup & Bridal",
      filterArt: "Hands & Art",
      selectedBarText: "service(s) added to your reservation.",
      proceedBooking: "Proceed to Reserve →",
      bridalEyebrow: "Chapter IV · The Bridal Story",
      bridalTitle: "Your Journey to a <em>Radiant</em> Day",
      bridalSub: "From serene pre-bridal preparation to your unforgettable portrait — every chapter guided personally.",
      step1Title: "Personal Consultation",
      step1Desc: "We study your outfits, jewelry, skin tone, and lighting to design a look that feels authentically yours.",
      step2Title: "Skin & Spa Prep",
      step2Desc: "Restorative glow facials, hair spa, body spa, waxing, and manicure/pedicure rituals for luminous confidence.",
      step3Title: "Mehndi & Nail Art",
      step3Desc: "Intricate bridal mehndi paired with custom blush-gold nail art to elevate every close-up moment.",
      step4Title: "3D / HD Wedding Look",
      step4Desc: "Long-lasting 3D/HD bridal makeup, crisp draping, and sculpted hair styling with fresh floral touches.",
      galEyebrow: "Chapter V · Lookbook Plates",
      galTitle: "Studies of <em>Glow &amp; Grace</em>",
      galSub: "Click any plate to examine up close, or follow @beauty_by_samiksha__ for daily transformations.",
      galInstaBtn: "Follow @beauty_by_samiksha__ →",
      bookEyebrow: "Chapter VI · Booking",
      bookTitle: "Book Your Appointment Today",
      bookSub: "Compose your preferred date and rituals to dispatch a direct WhatsApp message to +91 93257 69158.",
      lblName: "Your Name *",
      lblPhone: "Phone Number *",
      lblDate: "Preferred Date",
      lblTime: "Time Slot",
      lblSelected: "Selected Rituals",
      noServiceSelected: "No services selected yet — pick from the ledger above or write a note below.",
      lblNotes: "Special Notes / Bridal Date",
      btnSendWa: "Send via WhatsApp →",
      btnCallDirect: "Call 9325769158",
      qrTitle: "Scan for WhatsApp",
      qrSub: "Scan to begin a direct conversation with our Bajajnagar studio.",
      qrBtn: "Open WhatsApp",
      visitEyebrow: "Chapter VII · Location",
      visitTitle: "Visit the <em>Atelier</em>",
      visitSub: "Disha Vrundhavan society near Bhondave Patil PB School, Bajajnagar.",
      addrLabel: "Address",
      phoneLabel: "Call & WhatsApp",
      instaLabel: "Instagram",
      hoursLabel: "Studio Hours",
      hoursVal: "Monday – Sunday: 10:00 AM – 8:30 PM (Prior booking recommended for bridal)",
      btnDirections: "Open Google Maps Directions →",
      faqEyebrow: "Notes & Answers",
      faqTitle: "Frequently Asked <em>Questions</em>",
      faq1Q: "Where is Beauty by Samiksha Parlour located?",
      faq1A: "Disha Vrundhavan society near Bhondave Patil PB School, Bajajnagar (Waluj MIDC), Chhatrapati Sambhajinagar, Maharashtra 431136.",
      faq2Q: "How do I reserve Bridal or 3D / HD Makeup?",
      faq2A: "Select Bridal Makeup or 3D / HD Makeup in the Service Ledger and send your date via WhatsApp, or call +91 93257 69158 directly.",
      faq3Q: "Which hair, skin, and bridal services are offered?",
      faq3A: "Threading, Waxing, Facial, Manicure / Pedicure, Hair Spa / Body Spa, Hair Cut, Permanent Hair Straightening, Hair Highlights, Bridal Makeup, 3D / HD Makeup, Hair Styling, Nail Art, and Mehndi.",
      footerAbout: "A calm, trusted ladies beauty and bridal atelier in Bajajnagar, Chhatrapati Sambhajinagar — dedicated to glowing skin, healthy hair, and confident grace.",
      footerTagline: "Special Care for Your Beauty",
      footerQuote: "Enhance Your Beauty. Elevate Your Confidence.",
      footerExplore: "Chapters",
      footerPopular: "Rituals",
      footerContact: "Contact",
      addService: "+ Add",
      addedService: "✓ Added"
    },
    mr: {
      brandSub: "बजाजनगर · छ. संभाजीनगर",
      navStory: "ओळख",
      navSignature: "खास सेवा",
      navServices: "सेवा सूची",
      navBridal: "ब्रायडल",
      navGallery: "गॅलरी",
      navVisit: "पत्ता",
      navBook: "बुकिंग",
      heroTagline: "Special Care for Your Beauty...",
      heroTitle: 'सौंदर्य अधिक खुलवा...<br /><em>आत्मविश्वास वाढवा...</em><span class="hero-roman-sub">ब्युटी बाय समीक्षा · बजाजनगर</span>',
      heroLead: "दिशा वृंदावन सोसायटी, भोंडवे पाटील पीबी स्कूलजवळ, बजाजनगर येथील शांत व विश्वासार्ह ब्युटी आणि ब्रायडल पार्लर.",
      heroCtaPrimary: "आजच बुकिंग करा",
      heroCtaSecondary: "सर्व सेवा पहा",
      heroStripCallLabel: "थेट बुकिंग",
      heroStripInstaLabel: "इन्स्टाग्राम",
      heroStripLocLabel: "ठिकाण",
      heroStripLocVal: "बजाजनगर, छ. संभाजीनगर",
      storyEyebrow: "अध्याय I · आमची ओळख",
      storyTitle: "सौम्य काळजी आणि <em>अभिजात</em> सौंदर्य",
      storyQuote: "“Our special care for your beauty...”",
      storyP1: "ब्युटी बाय समीक्षा येथे प्रत्येक सेवेची सुरुवात तुमच्या त्वचेची, केसांची आणि कार्यक्रमाची योग्य काळजी समजून घेऊन होते.",
      storyP2: "थ्रेडिंग, ग्लोइंग फेशियल, हेअर स्पा किंवा लग्नसोहळ्यातील 3D/HD ब्रायडल मेकअप, मेहंदी व नेल आर्ट — प्रत्येक सेवेत तुम्हाला परिपूर्णतेचा अनुभव मिळतो.",
      pillar1Title: "१३ सेवा",
      pillar1Sub: "त्वचा, केस, स्पा व ब्रायडल",
      pillar2Title: "स्वच्छ व सुरक्षित",
      pillar2Sub: "त्वचेस अनुकूल काळजी",
      pillar3Title: "3D / HD",
      pillar3Sub: "ब्रायडल स्टुडिओ",
      sigEyebrow: "अध्याय II · खास सेवा",
      sigTitle: "आमच्या तीन <em>सर्वाधिक पसंतीच्या</em> सेवा",
      sigSub: "अचूक थ्रेडिंग, तेजस्वी मेकअप आणि त्वचा निगा देणारे खास फेशियल.",
      sig1Badge: "थ्रेडिंग",
      sig1Title: "थ्रेडिंग",
      sig1Desc: "चेहऱ्याच्या नैसर्गिक सौंदर्याला शोभेल असे अचूक, स्वच्छ व सौम्य आयब्रो थ्रेडिंग.",
      sig2Badge: "मेकअप",
      sig2Title: "ब्रायडल व HD मेकअप",
      sig2Desc: "फोटोग्राफीसाठी परफेक्ट, दिवसभर टिकणारा आणि अत्यंत नैसर्गिक फिनिश देणारा 3D/HD मेकअप.",
      sig3Badge: "फेशियल",
      sig3Title: "ग्लो फेशियल",
      sig3Desc: "त्वचेला खोल स्वच्छता, ओलावा आणि नैसर्गिक चमक देणारे खास फेशियल उपचार.",
      btnBookThis: "बुकिंगमध्ये जोडा",
      srvEyebrow: "अध्याय III · आमच्या सेवा",
      srvTitle: "संपूर्ण <em>सेवा सूची</em>",
      srvSub: "WhatsApp बुकिंगसाठी एक किंवा अधिक सेवा निवडा.",
      filterAll: "सर्व (१३)",
      filterSkin: "त्वचा व काळजी",
      filterHair: "हेअर स्टुडिओ",
      filterMakeup: "मेकअप व ब्रायडल",
      filterArt: "हात व नेल आर्ट",
      selectedBarText: "सेवा तुमच्या बुकिंग यादीत जोडल्या आहेत.",
      proceedBooking: "बुकिंगकडे जा →",
      bridalEyebrow: "अध्याय IV · ब्रायडल प्रवास",
      bridalTitle: "तुमच्या खास <em>लग्नसोहळ्याची</em> तयारी",
      bridalSub: "प्री-ब्रायडल स्किन प्रेपपासून ते तुमच्या स्वप्नातील वेडिंग लूकपर्यंत आमची खास साथ.",
      step1Title: "वैयक्तिक सल्लामसलत",
      step1Desc: "तुमचा पोशाख, दागिने आणि त्वचेचा टोन लक्षात घेऊन तुमच्यासाठी योग्य लूकची निवड.",
      step2Title: "त्वचा व स्पा तयारी",
      step2Desc: "नैसर्गिक तेजासाठी फेशियल, हेअर स्पा, बॉडी स्पा, वॅक्सिंग व मॅनिक्युअर/पेडिक्युअर.",
      step3Title: "मेहंदी व नेल आर्ट",
      step3Desc: "आकर्षक ब्रायडल मेहंदी डिझाईन्स आणि सुंदर पर्ल/ग्लॉसी नेल आर्ट.",
      step4Title: "3D / HD वेडिंग लूक",
      step4Desc: "दिवसभर टिकणारा 3D/HD ब्रायडल मेकअप आणि गजऱ्यासह पारंपरिक हेअर स्टायलिंग.",
      galEyebrow: "अध्याय V · सौंदर्य दालन",
      galTitle: "सौंदर्य आणि <em>आत्मविश्वासाची</em> झलक",
      galSub: "अधिक फोटोंसाठी @beauty_by_samiksha__ इन्स्टाग्राम पेजला भेट द्या.",
      galInstaBtn: "@beauty_by_samiksha__ ला फॉलो करा →",
      bookEyebrow: "अध्याय VI · बुकिंग",
      bookTitle: "सेवांसाठी आजच बुकिंग करा !",
      bookSub: "तुमचे नाव, तारीख आणि आवडत्या सेवा निवडून थेट WhatsApp (9325769158) वर बुकिंग संदेश पाठवा.",
      lblName: "तुमचे नाव *",
      lblPhone: "मोबाईल क्रमांक *",
      lblDate: "पसंतीची तारीख",
      lblTime: "पसंतीची वेळ",
      lblSelected: "निवडलेल्या सेवा",
      noServiceSelected: "अजून कोणतीही सेवा निवडलेली नाही — वरील यादीतून सेवा निवडा.",
      lblNotes: "विशेष माहिती / लग्नसोहळ्याची तारीख",
      btnSendWa: "WhatsApp वर बुकिंग पाठवा →",
      btnCallDirect: "कॉल करा 9325769158",
      qrTitle: "Scan for WhatsApp",
      qrSub: "थेट WhatsApp चॅट सुरू करण्यासाठी हा QR कोड स्कॅन करा.",
      qrBtn: "थेट WhatsApp उघडा",
      visitEyebrow: "अध्याय VII · आमचे ठिकाण",
      visitTitle: "बजाजनगर येथील <em>पार्लरला</em> भेट द्या",
      visitSub: "दिशा वृंदावन सोसायटी, भोंडवे पाटील पीबी स्कूलजवळ, बजाजनगर.",
      addrLabel: "पत्ता",
      phoneLabel: "कॉल व WhatsApp",
      instaLabel: "इन्स्टाग्राम",
      hoursLabel: "वेळ",
      hoursVal: "सोमवार ते रविवार: सकाळी १०:०० ते रात्री ८:३० (ब्रायडलसाठी आगाऊ बुकिंग आवश्यक)",
      btnDirections: "Google Maps वर दिशा पहा →",
      faqEyebrow: "महत्त्वाचे प्रश्न",
      faqTitle: "नेहमी विचारले जाणारे <em>प्रश्न</em>",
      faq1Q: "ब्युटी बाय समीक्षा पार्लर कुठे आहे?",
      faq1A: "दिशा वृंदावन सोसायटी, भोंडवे पाटील पीबी स्कूलजवळ, बजाजनगर (वाळूज एमआयडीसी), छत्रपती संभाजीनगर, महाराष्ट्र ४३११३६.",
      faq2Q: "ब्रायडल मेकअप किंवा 3D / HD मेकअप बुकिंग कसे करावे?",
      faq2A: "सेवा सूचीतून ब्रायडल मेकअप निवडा आणि WhatsApp फॉर्मद्वारे तारीख पाठवा किंवा 9325769158 वर कॉल करा.",
      faq3Q: "तुम्ही कोणत्या सेवा देता?",
      faq3A: "थ्रेडिंग, वॅक्सिंग, फेशियल, मॅनिक्युअर/पेडिक्युअर, हेअर स्पा/बॉडी स्पा, हेअर कट, पर्मनंट हेअर स्ट्रेटनिंग, हेअर हायलाईट्स, ब्रायडल मेकअप, 3D/HD मेकअप, हेअर स्टायलिंग, नेल आर्ट आणि मेहंदी.",
      footerAbout: "बजाजनगर, छत्रपती संभाजीनगर येथील विश्वासार्ह आणि शांत ब्युटी व ब्रायडल पार्लर.",
      footerTagline: "तुमच्या सौंदर्याची, आमची खास काळजी...",
      footerQuote: "सौंदर्य अधिक खुलवा... आत्मविश्वास वाढवा...",
      footerExplore: "विभाग",
      footerPopular: "लोकप्रिय सेवा",
      footerContact: "संपर्क",
      addService: "+ निवडा",
      addedService: "✓ निवडले"
    }
  };

  let currentLang = "en";
  let activeFilter = "all";
  const selectedIds = new Set();

  const header = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const servicesGrid = document.getElementById("servicesGrid");
  const selectionBar = document.getElementById("selectionBar");
  const selectedCount = document.getElementById("selectedCount");
  const selectedChips = document.getElementById("selectedChips");
  const bookingForm = document.getElementById("bookingForm");

  // Scroll Progress + Header State
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 30);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Surreal Custom Brass Cursor Halo
  const halo = document.getElementById("cursorHalo");
  if (halo && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    window.addEventListener("mousemove", e => {
      halo.style.left = `${e.clientX}px`;
      halo.style.top = `${e.clientY}px`;
      halo.classList.add("is-active");
    }, { passive: true });

    document.addEventListener("mouseover", e => {
      const target = e.target.closest("a, button, .gallery-plate, .triptych-card, .ledger-row");
      halo.classList.toggle("is-hover", Boolean(target));
    });
  }

  // Render Apothecary Service Ledger
  function renderServices() {
    const t = I18N[currentLang];
    const items = activeFilter === "all" ? SERVICES : SERVICES.filter(s => s.cat === activeFilter);

    servicesGrid.innerHTML = items.map(s => {
      const isSelected = selectedIds.has(s.id);
      return `
        <div class="ledger-row ${isSelected ? "is-selected" : ""}" data-id="${s.id}">
          <span class="ledger-num">${s.num}</span>
          <div class="ledger-title-group">
            <h3>${s.name[currentLang]}</h3>
          </div>
          <p class="ledger-desc">${s.desc[currentLang]}</p>
          <span class="ledger-duration">${s.duration}</span>
          <button type="button" class="ledger-btn" data-toggle-id="${s.id}">
            ${isSelected ? t.addedService : t.addService}
          </button>
        </div>
      `;
    }).join("");

    servicesGrid.querySelectorAll("[data-toggle-id]").forEach(btn => {
      btn.addEventListener("click", () => toggleService(btn.dataset.toggleId));
    });
  }

  function toggleService(id, forceAdd = false) {
    if (forceAdd) selectedIds.add(id);
    else if (selectedIds.has(id)) selectedIds.delete(id);
    else selectedIds.add(id);
    renderServices();
    renderSelectedChips();
  }

  function renderSelectedChips() {
    const count = selectedIds.size;
    selectedCount.textContent = String(count);
    selectionBar.hidden = count === 0;

    if (count === 0) {
      selectedChips.innerHTML = `<span style="color: var(--ink-muted); font-size: 0.86rem;">${I18N[currentLang].noServiceSelected}</span>`;
      return;
    }
    selectedChips.innerHTML = Array.from(selectedIds).map(id => {
      const s = SERVICES.find(x => x.id === id);
      if (!s) return "";
      return `<span class="chip">${s.name[currentLang]} <button type="button" aria-label="Remove ${s.name.en}" data-remove-id="${id}">&times;</button></span>`;
    }).join("");

    selectedChips.querySelectorAll("[data-remove-id]").forEach(btn => {
      btn.addEventListener("click", () => toggleService(btn.dataset.removeId));
    });
  }

  const MARQUEE = {
    en: ["Bridal Makeup", "3D / HD Artistry", "Botanical Facial", "Hair Spa & Highlights", "Mehndi & Nail Art", "Precision Threading"],
    mr: ["ब्रायडल मेकअप", "3D / HD मेकअप", "ग्लो फेशियल", "हेअर स्पा व हायलाईट्स", "मेहंदी व नेल आर्ट", "अचूक थ्रेडिंग"]
  };

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "mr" ? "mr" : "en";
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const k = el.dataset.i18nHtml;
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    const marqueeTrack = document.getElementById("marqueeTrack");
    if (marqueeTrack) {
      const items = [...MARQUEE[lang], ...MARQUEE[lang]];
      marqueeTrack.innerHTML = items.map(item => `<span>${item}</span><span class="dot">✦</span>`).join("");
    }
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });
    renderServices();
    renderSelectedChips();
  }

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  document.querySelectorAll(".filter-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      activeFilter = tab.dataset.filter;
      renderServices();
    });
  });

  document.querySelectorAll(".js-quick-book").forEach(btn => {
    btn.addEventListener("click", () => {
      toggleService(btn.dataset.serviceId, true);
      document.getElementById("book").scrollIntoView({ behavior: "smooth" });
    });
  });

  // WhatsApp Submission
  bookingForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const date = document.getElementById("prefDate").value;
    const time = document.getElementById("prefTime").value;
    const notes = document.getElementById("custNotes").value.trim();
    const selectedNames = Array.from(selectedIds)
      .map(id => {
        const s = SERVICES.find(x => x.id === id);
        return s ? s.name[currentLang] : "";
      })
      .filter(Boolean);

    const lines = [
      "Hello Beauty by Samiksha ✨",
      "I would like to book an appointment:",
      "",
      `👤 Name: ${name}`,
      `📞 Phone: ${phone}`,
      date ? `📅 Date: ${date}` : null,
      `⏰ Slot: ${time}`,
      selectedNames.length ? `💅 Services: ${selectedNames.join(", ")}` : "💅 Services: Consultation / General Inquiry",
      notes ? `📝 Notes: ${notes}` : null
    ].filter(x => x !== null);

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  });

  // Mobile Drawer
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const closeDrawer = () => {
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
  };
  menuToggle.addEventListener("click", () => {
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
  });
  menuClose.addEventListener("click", closeDrawer);
  mobileDrawer.addEventListener("click", e => { if (e.target === mobileDrawer) closeDrawer(); });
  mobileDrawer.querySelectorAll("a").forEach(a => a.addEventListener("click", closeDrawer));

  // Gallery Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  };
  document.querySelectorAll(".gallery-plate").forEach(item => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = item.dataset.caption || img.alt;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeLightbox(); closeDrawer(); } });

  // FAQ Accordion
  document.querySelectorAll(".faq-item").forEach(item => {
    const q = item.querySelector(".faq-question");
    const a = item.querySelector(".faq-answer");
    q.addEventListener("click", () => {
      const open = item.classList.toggle("is-open");
      q.setAttribute("aria-expanded", String(open));
      a.style.maxHeight = open ? `${a.scrollHeight}px` : "0px";
    });
  });

  // Scroll Reveal
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  applyLanguage("en");
})();
