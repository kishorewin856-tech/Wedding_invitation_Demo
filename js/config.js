/**
 * =====================================================================
 * KSD Digital Studio — Christian Wedding Invitation Configuration
 * =====================================================================
 * Edit this file to customize the invitation for any couple.
 * All English & Tamil content, dates, venues, Google Maps links,
 * parents' names, Bible verses, and media paths are centralized here.
 */

window.WEDDING_CONFIG = {
  // Branding
  studioName: "KSD Digital Studio",
  studioTagline: "Crafting Timeless Digital Wedding Invitations",

  // Couple Details
  couple: {
    groom: {
      nameEn: "Joseph",
      nameTa: "ஜோசப்",
      titleEn: "Groom",
      titleTa: "மணமகன்",
      bioEn: "Son of Mr. & Mrs. David",
      bioTa: "திரு. மற்றும் திருமதி. டேவிட் அவர்களின் மகன்",
      photo: "assets/images/groom.svg"
    },
    bride: {
      nameEn: "Maria",
      nameTa: "மரியா",
      titleEn: "Bride",
      titleTa: "மணமகள்",
      bioEn: "Daughter of Mr. & Mrs. Samuel",
      bioTa: "திரு. மற்றும் திருமதி. சாமுவேல் அவர்களின் மகள்",
      photo: "assets/images/bride.svg"
    },
    displayTitleEn: "JOSEPH & MARIA",
    displayTitleTa: "ஜோசப் & மரியா",
    quoteEn: "Two hearts, one promise, one beautiful journey.",
    quoteTa: "இரு இதயங்கள், ஓர் உறுதிமொழி, ஓர் அழகான வாழ்க்கைப் பயணம்."
  },

  // Welcome Screen
  welcome: {
    invocation: "IN THE NAME OF THE FATHER, AND OF THE SON, AND OF THE HOLY SPIRIT.",
    verseEn: "“Love is patient, love is kind.”",
    verseRefEn: "– 1 Corinthians 13:4",
    verseTa: "“அன்பு நீடிய சாந்தமும் தயவுமுள்ளது.”",
    verseRefTa: "– 1 கொரிந்தியர் 13:4",
    headingEn: "Together with God's Blessings",
    headingTa: "இறைவனின் ஆசீர்வாதத்துடன்",
    messageEn:
      "With the blessings of God and our beloved families, we joyfully invite you to celebrate our wedding.",
    buttonEn: "OPEN INVITATION",
    buttonTa: "அழைப்பிதழை திறக்க"
  },

  // Main Invitation Card
  invitation: {
    graceEn: "WITH THE GRACE OF ALMIGHTY GOD",
    graceTa: "சர்வ வல்லமையுள்ள இறைவனின் அருளாலும்",
    familiesEn: "Together with their loving families,",
    familiesTa: "இரு குடும்பத்தினரின் அன்பான ஆசீர்வாதத்துடன்",
    inviteLineEn: "We joyfully invite you to witness and celebrate the Holy Matrimony of",
    inviteLineTa: "இறைவனின் முன்னிலையில் திருமண பந்தத்தில் இணையவிருக்கும்",
    sacramentEn: "THE SACRAMENT OF HOLY MATRIMONY",
    sacramentTa: "திருமணத் திருவிழா",
    closingNoteEn:
      "Your gracious presence and blessings will make our special day even more meaningful.",
    closingNoteTa:
      "தங்களின் வருகையும் வாழ்த்துகளும் எங்கள் வாழ்வின் இந்த இனிய நாளை மேலும் சிறப்பாக்கும்."
  },

  // Wedding Ceremony Details (used for Countdown as well)
  ceremony: {
    headingEn: "THE WEDDING CELEBRATION",
    headingTa: "திருமண நிகழ்ச்சி விவரங்கள்",
    eventEn: "Holy Matrimony",
    eventTa: "திருமணத் திருவிழா",
    // ISO 8601 date-time with timezone (+05:30 IST) for accurate countdown
    isoDateTime: "2027-02-20T10:00:00+05:30",
    dateEn: "20 February 2027, Saturday",
    dateTa: "20 பிப்ரவரி 2027",
    timeEn: "10:00 AM",
    timeTa: "காலை 10:00 மணி",
    venueEn: "St. Mary's Church",
    venueTa: "புனித மரியாள் ஆலயம்",
    locationEn: "Coimbatore, Tamil Nadu, India",
    locationTa: "கோயம்புத்தூர்.",
    mapButtonEn: "VIEW CHURCH LOCATION",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=St.+Mary's+Church+Coimbatore+Tamil+Nadu+India"
  },

  // Reception Details
  reception: {
    headingEn: "THE RECEPTION",
    headingTa: "திருமண வரவேற்பு",
    dateEn: "20 February 2027",
    dateTa: "20 பிப்ரவரி 2027",
    timeEn: "6:00 PM onwards",
    timeTa: "மாலை 6:00 மணி முதல்",
    venueEn: "Royal Celebration Hall",
    venueTa: "ராயல் செலிப்ரேஷன் ஹால்",
    locationEn: "Coimbatore, Tamil Nadu, India",
    locationTa: "கோயம்புத்தூர்.",
    mapButtonEn: "VIEW RECEPTION LOCATION",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Royal+Celebration+Hall+Coimbatore+Tamil+Nadu+India"
  },

  // Countdown Settings
  countdown: {
    headingEn: "COUNTING THE DAYS TO FOREVER",
    headingTa: "எங்கள் வாழ்வின் இனிய நாளை எதிர்நோக்கி",
    completedMessageEn: "Today marks the beginning of forever.",
    completedMessageTa: "இன்று எங்கள் வாழ்வின் அழகான பயணம் தொடங்குகிறது."
  },

  // Family Invitation
  families: {
    headingEn: "WITH LOVE FROM OUR FAMILIES",
    headingTa: "அன்புடன் அழைக்கும் குடும்பத்தினர்",
    groomParentsLabelEn: "Groom's Parents",
    groomParentsEn: "Mr. & Mrs. David",
    groomParentsTa: "திரு. மற்றும் திருமதி. டேவிட்",
    brideParentsLabelEn: "Bride's Parents",
    brideParentsEn: "Mr. & Mrs. Samuel",
    brideParentsTa: "திரு. மற்றும் திருமதி. சாமுவேல்",
    messageEn:
      "With the love and blessings of our parents, we invite you to join us as we begin a beautiful new chapter of life.",
    messageTa:
      "எங்கள் பெற்றோரின் அன்பும் ஆசீர்வாதமும் நிறைந்த இந்நாளில், எங்களுடன் இணைந்து மகிழ்ச்சியைப் பகிர்ந்துகொள்ள அன்புடன் அழைக்கிறோம்."
  },

  // Photo Gallery (6 replaceable photographs)
  gallery: [
    {
      src: "assets/images/gallery-1.svg",
      captionEn: "Joseph & Maria — Outside the Church",
      captionTa: "தேவாலய வளாகத்தில் ஜோசப் & மரியா"
    },
    {
      src: "assets/images/gallery-2.svg",
      captionEn: "The Sanctuary — Prepared for Holy Matrimony",
      captionTa: "திருமணத்திற்காக அலங்கரிக்கப்பட்ட ஆலயம்"
    },
    {
      src: "assets/images/gallery-3.svg",
      captionEn: "White Roses & Champagne Gold Florals",
      captionTa: "வெள்ளை ரோஜா மற்றும் மலர் அலங்காரம்"
    },
    {
      src: "assets/images/gallery-4.svg",
      captionEn: "Promises Sealed in Faith & Love",
      captionTa: "வேதமும் திருமண மோதிரங்களும்"
    },
    {
      src: "assets/images/gallery-5.svg",
      captionEn: "Floral Wedding Reception Stage",
      captionTa: "திருமண வரவேற்பு மேடை"
    },
    {
      src: "assets/images/gallery-6.svg",
      captionEn: "Walking Together into Forever",
      captionTa: "இணைந்து தொடங்கும் அழகான பயணம்"
    }
  ],

  // Closing Blessings Section
  closing: {
    verseEn: "“WHAT GOD HAS JOINED TOGETHER, LET NO ONE SEPARATE.”",
    verseRefEn: "– MATTHEW 19:6",
    verseTa: "“ஆகையால் தேவன் இணைத்ததை மனுஷன் பிரிக்காதிருக்கக்கடவன்.”",
    verseRefTa: "– மத்தேயு 19:6",
    presenceEn: "YOUR PRESENCE IS OUR GREATEST BLESSING.",
    presenceTa: "தங்களின் வருகையே எங்களுக்கு மிகப்பெரிய ஆசீர்வாதம்.",
    signOffEn: "With Love,",
    namesEn: "Joseph & Maria",
    andFamiliesEn: "And Our Families"
  },

  // Optional Background Music
  // Place an MP3 file at assets/music/wedding-theme.mp3 or update the path below.
  // Music NEVER autoplays; guests can toggle it using the floating button.
  music: {
    src: "assets/music/wedding-theme.mp3",
    title: "Soft Wedding Instrumental"
  }
};
