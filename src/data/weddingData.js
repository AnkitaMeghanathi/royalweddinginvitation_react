// Central editable configuration for The Royal Wedding Chronicles.
// Update bride/groom names, wedding date & time, families, events, venue, gallery, or RSVP settings here.

import wideRoyalVenue from '../assets/images/wide/royal-venue.jpg'
import sceneRamMandir from '../assets/images/wide/scene-ram-mandir.jpg'
import sceneAisleCouple from '../assets/images/wide/scene-aisle-couple.jpg'
import peacockBridgeScene from '../assets/images/wide/peacock-bridge-scene.jpg'
import elephantLotusFinale from '../assets/images/wide/elephant-lotus-finale.jpg'
import wideCouple from '../assets/images/wide/gallery-couple.jpg'
import wideEngagement from '../assets/images/wide/gallery-engagement.jpg'
import wideHaldi from '../assets/images/wide/gallery-haldi.jpg'
import wideMehendi from '../assets/images/wide/gallery-mehendi.jpg'
import wideSangeet from '../assets/images/wide/gallery-sangeet.jpg'
import wideFamily from '../assets/images/wide/gallery-family.jpg'

import bridePortrait from '../assets/images/bride/bride-portrait.jpg'
import groomPortrait from '../assets/images/groom/groom-portrait.jpg'
import romanticCouple from '../assets/images/couple/romantic-couple.jpg'
import palaceAtDusk from '../assets/images/hero/palace-at-dusk.jpg'
import palaceGazebo from '../assets/images/venues/palace-gazebo.jpg'
import palaceCorridor from '../assets/images/venue-details/palace-corridor.jpg'
import royalElephant from '../assets/images/baraat/royal-elephant-entry.jpg'
import candleAndFlowers from '../assets/images/details/candle-and-flowers.jpg'
import roseCandleDecor from '../assets/images/florals/rose-candle-decor.jpg'
import bridalJewellery from '../assets/images/jewellery/bridal-jewellery.jpg'
import floralMandap from '../assets/images/mandap-decor/floral-mandap.jpg'
import haldiCelebration from '../assets/images/haldi/haldi-celebration.jpg'
import mehendiHands from '../assets/images/mehendi/mehendi-hands.jpg'
import sangeetNight from '../assets/images/sangeet/sangeet-night.jpg'
import weddingFireRitual from '../assets/images/wedding-ceremony/wedding-fire-ritual.jpg'
import grandReception from '../assets/images/reception/grand-reception.jpg'

export const FALLBACK_IMAGE = wideRoyalVenue

export const weddingData = {
  // Couple details (names stay untranslated across languages)
  bride: {
    firstName: 'Ananya',
    name: 'Ananya Sharma',
    image: bridePortrait,
    fallback: wideCouple,
    parents: {
      en: 'Daughter of Smt. Kavita & Shri Rajeshwar Sharma',
      hi: 'श्रीमती कविता एवं श्री राजेश्वर शर्मा की सुपुत्री',
    },
    origin: {
      en: 'Jaipur, Rajasthan',
      hi: 'जयपुर, राजस्थान',
    },
    intro: {
      en: 'Raised amidst the sunlit courtyards of Jaipur, Ananya carries a quiet grace, a love for classical ragas, and an infectious warmth that turns every gathering into home.',
      hi: 'जयपुर के सुनहरे आँगनों में पली-बढ़ी अनन्या अपनी सौम्यता, शास्त्रीय संगीत के प्रति प्रेम और आत्मीय मुस्कान से हर पल को यादगार बना देती हैं।',
    },
  },
  groom: {
    firstName: 'Aarav',
    name: 'Aarav Mehta',
    image: groomPortrait,
    fallback: wideCouple,
    parents: {
      en: 'Son of Smt. Meenakshi & Shri Devendra Mehta',
      hi: 'श्रीमती मीनाक्षी एवं श्री देवेंद्र मेहता के सुपुत्र',
    },
    origin: {
      en: 'Udaipur, Rajasthan',
      hi: 'उदयपुर, राजस्थान',
    },
    intro: {
      en: 'Thoughtful, grounded, and endlessly curious, Aarav believes the finest architecture in life is built from patience, laughter, and shared quiet mornings.',
      hi: 'सौम्य, संवेदनशील और जीवन के प्रति गहरी समझ रखने वाले आरव मानते हैं कि सबसे खूबसूरत रिश्ते धैर्य, हँसी और साथ बिताए पलों से बनते हैं।',
    },
  },

  monogram: 'A & A',
  weddingDateISO: '2027-02-18T19:00:00+05:30',
  date: {
    en: '18 February 2027',
    hi: '18 फ़रवरी 2027',
  },
  weddingTime: {
    en: '7:00 PM IST',
    hi: 'सायं 7:00 बजे',
  },
  locationShort: {
    en: 'Udaipur, Rajasthan',
    hi: 'उदयपुर, राजस्थान',
  },
  heroImage: sceneRamMandir,
  aisleCoupleImage: sceneAisleCouple,
  peacockBridgeImage: peacockBridgeScene,
  mandapImage: floralMandap,
  highlightBannerImage: wideFamily,
  elephantLotusImage: elephantLotusFinale,
  heroVignette: palaceAtDusk,
  mapEmbedUrl: 'https://maps.google.com/maps?q=Lake%20Pichola%20Udaipur%20Rajasthan&t=&z=14&ie=UTF8&iwloc=&output=embed',

  thingsToKnow: {
    en: [
      { title: 'Dress Code', text: 'Traditional Indian festive & royal couture across the wedding ceremonies.' },
      { title: 'Stay & Hospitality', text: 'Curated heritage suites near Lake Pichola are reserved for wedding guests.' },
      { title: 'Valet & Parking', text: 'Complimentary chauffeur valet parking is available at every palace courtyard.' },
      { title: 'Airport Transfers', text: 'Shuttle cars from Maharana Pratap Airport, Udaipur can be arranged via our concierge.' },
      { title: 'Wedding Concierge', text: '+91 98765 43210 · rsvp@royalweddingchronicles.example' },
    ],
    hi: [
      { title: 'पहनावा', text: 'सभी समारोहों के लिए पारंपरिक भारतीय उत्सवी एवं शाही परिधान।' },
      { title: 'आवास व्यवस्था', text: 'पिछोला झील के पास अतिथियों के लिए विशेष हेरिटेज कक्ष आरक्षित हैं।' },
      { title: 'पार्किंग एवं वैले', text: 'प्रत्येक महल प्रांगण में निःशुल्क वैले पार्किंग उपलब्ध रहेगी।' },
      { title: 'यातायात सहायता', text: 'उदयपुर हवाई अड्डे से महल तक वाहन सुविधा उपलब्ध कराई जाएगी।' },
      { title: 'संपर्क सूत्र', text: '+91 98765 43210 · rsvp@royalweddingchronicles.example' },
    ],
  },

  venue: {
    name: {
      en: 'Jagmandir Courtyard Palace',
      hi: 'जगमंदिर कोर्टयार्ड पैलेस',
    },
    address: {
      en: 'Lake Pichola Road, City Palace Complex, Udaipur, Rajasthan 313001, India',
      hi: 'लेक पिछोला रोड, सिटी पैलेस परिसर, उदयपुर, राजस्थान 313001, भारत',
    },
    description: {
      en: 'Set along the tranquil waters of Lake Pichola, this seventeenth-century sandstone sanctuary glows each evening with brass mashals, carved jharokhas, and fragrant lotus gardens — a timeless stage for our sacred vows.',
      hi: 'पिछोला झील के शांत जल के किनारे बसा यह सतराहवीं शताब्दी का बलुआ पत्थर का महल हर शाम पीतल के दीपों, नक्काशीदार झरोखों और कमल के बाग़ों से जगमगा उठता है — हमारे पवित्र फेरों का अद्वितीय साक्षी।',
    },
    image: wideRoyalVenue,
    detailImage: palaceGazebo,
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Lake+Pichola+Udaipur+Rajasthan',
    highlights: {
      en: [
        'Royal Heritage Architecture & Carved Sandstone Arches',
        'Lakeside Lotus Courtyard & Illuminated Mashal Walkways',
        'Traditional Rajasthani Hospitality & Chauffeur Valet',
        'Curated Palace Suite Stays for Wedding Guests',
      ],
      hi: [
        'शाही विरासत वास्तुकला और नक्काशीदार बलुआ पत्थर के मेहराब',
        'झील किनारे कमल आँगन और दीपों से सजे गलियारे',
        'पारंपरिक राजस्थानी आतिथ्य और वैले सेवा',
        'अतिथियों के लिए महल परिसर में विशेष आवास व्यवस्था',
      ],
    },
  },

  musicSrc: '/music/wedding-instrumental.wav',
  contactEmail: 'rsvp@royalweddingchronicles.example',
  contactPhone: '+91 98765 43210',
  rsvpEndpoint: '',

  loveStoryBackdrop: wideRoyalVenue,
  loveStory: [
    {
      id: 'first-meeting',
      year: 'Chapter I · 2023',
      backdrop: wideRoyalVenue,
      leftImage: bridePortrait,
      rightImage: groomPortrait,
      title: {
        en: 'Our First Meeting',
        hi: 'हमारी पहली मुलाकात',
      },
      subtitle: {
        en: 'Jaipur Literary Courtyard',
        hi: 'जयपुर साहित्यिक आँगन',
      },
      text: {
        en: 'A sudden winter shower pushed two strangers beneath the same carved sandstone colonnade. Between shared umbrellas and warm saffron chai, time gently slowed.',
        hi: 'सर्दियों की एक अचानक आई बारिश ने दो अजनबियों को एक ही नक्काशीदार दालान के नीचे ला खड़ा किया। केसर चाय और मुस्कान के बीच समय जैसे ठहर सा गया।',
      },
    },
    {
      id: 'first-conversation',
      year: 'Chapter II · 2023',
      backdrop: wideSangeet,
      leftImage: candleAndFlowers,
      rightImage: roseCandleDecor,
      title: {
        en: 'The First Conversation',
        hi: 'पहली बातचीत',
      },
      subtitle: {
        en: 'Lanterns & Late-Evening Music',
        hi: 'दीप और संध्या का संगीत',
      },
      text: {
        en: 'What began as a polite exchange about old Rajasthani architecture turned into four hours of effortless stories beneath glowing brass lanterns.',
        hi: 'राजस्थानी वास्तुकला पर एक साधारण चर्चा कब चार घंटे की आत्मीय बातचीत में बदल गई, इसका एहसास ही नहीं हुआ।',
      },
    },
    {
      id: 'falling-in-love',
      year: 'Chapter III · 2024',
      backdrop: wideCouple,
      leftImage: romanticCouple,
      rightImage: wideMehendi,
      title: {
        en: 'Falling in Love',
        hi: 'प्रेम का अनुराग',
      },
      subtitle: {
        en: 'Two Worlds Harmonized',
        hi: 'दो संसारों का मिलन',
      },
      text: {
        en: 'Across seasons of travel, family festivals, and handwritten letters, quiet friendship blossomed into an unmistakable devotion that felt like home.',
        hi: 'त्योहारों, यात्राओं और अनगिनत यादों के बीच हमारी मित्रता धीरे-धीरे जीवन भर के खूबसूरत अनुराग में बदल गई।',
      },
    },
    {
      id: 'the-proposal',
      year: 'Chapter IV · 2025',
      backdrop: wideEngagement,
      leftImage: palaceGazebo,
      rightImage: wideEngagement,
      title: {
        en: 'The Proposal',
        hi: 'जीवन भर का प्रस्ताव',
      },
      subtitle: {
        en: 'Sunset Over Lake Pichola',
        hi: 'पिछोला झील पर सूर्यास्त',
      },
      text: {
        en: 'At twilight beside a marble baradari surrounded by blooming lotuses, Aarav knelt with an heirloom ring and asked for a lifetime together.',
        hi: 'संध्या के सुनहरे प्रकाश में कमल से सजे सरोवर के किनारे, आरव ने जीवन भर के साथ का अमूल्य वचन माँगा।',
      },
    },
    {
      id: 'together-forever',
      year: 'Chapter V · 2027',
      backdrop: wideFamily,
      leftImage: weddingFireRitual,
      rightImage: floralMandap,
      title: {
        en: 'Together Forever',
        hi: 'सदा के लिए साथ',
      },
      subtitle: {
        en: 'Our Royal Celebration',
        hi: 'हमारा शाही विवाह उत्सव',
      },
      text: {
        en: 'Now, surrounded by our dearest families and friends, we step toward the sacred fire to begin our greatest chapter yet.',
        hi: 'अब अपने प्रिय परिवारों और मित्रों के आशीर्वाद के साथ हम पवित्र अग्नि के समक्ष नए जीवन की शुरुआत करने जा रहे हैं।',
      },
    },
  ],

  loveLetter: {
    prompt: {
      en: 'Click the Golden Seal to Read Our Letter',
      hi: 'हमारा प्रेम पत्र पढ़ने के लिए स्वर्ण मुहर पर क्लिक करें',
    },
    closePrompt: {
      en: 'Fold Letter',
      hi: 'पत्र बंद करें',
    },
    salutation: {
      en: 'Dearest Family & Friends,',
      hi: 'प्रिय परिवार एवं मित्रगण,',
    },
    body: {
      en: 'Every glance, every shared monsoon evening, and every whispered prayer has led us to this sacred courtyard in Udaipur. What began as a chance moment beneath sandstone arches grew into a love blessed by two wonderful families. Thank you for walking beside us as our forever begins.',
      hi: 'हर मुस्कान, हर साथ बिताई शाम और बड़ों का हर आशीर्वाद हमें उदयपुर के इस पावन आँगन तक ले आया है। बलुआ पत्थर के मेहराबों के नीचे शुरू हुई एक छोटी सी बात आज दो परिवारों के संगम का उत्सव बन गई है। हमारे सदा के सफ़र में शामिल होने के लिए हृदय से धन्यवाद।',
    },
    signOff: {
      en: 'With endless love & gratitude,',
      hi: 'असीम प्रेम एवं कृतज्ञता सहित,',
    },
  },

  storyPolaroids: [
    {
      id: 'pol-1',
      image: wideCouple,
      date: 'Nov 2023',
      frontTitle: { en: 'Under Amber Arches', hi: 'सुनहरे मेहराबों के नीचे' },
      backNote: {
        en: 'Where we realized four hours felt like four minutes.',
        hi: 'जहाँ चार घंटे पल भर जैसे बीत गए।',
      },
    },
    {
      id: 'pol-2',
      image: wideEngagement,
      date: 'Oct 2025',
      frontTitle: { en: 'The Golden Promise', hi: 'स्वर्णिम वचन' },
      backNote: {
        en: 'Two rings, rose petals, and one heartfelt "Yes."',
        hi: 'दो अंगूठियाँ, गुलाब की पंखुड़ियाँ और एक प्यारी सी "हाँ"।',
      },
    },
    {
      id: 'pol-3',
      image: wideHaldi,
      date: 'Feb 2027',
      frontTitle: { en: 'Marigold Mornings', hi: 'गेंदे की सुनहरी सुबह' },
      backNote: {
        en: 'Dancing into our wedding week surrounded by family.',
        hi: 'परिवार के संग उत्सव की मधुर शुरुआत।',
      },
    },
    {
      id: 'pol-4',
      image: wideFamily,
      date: 'Forever',
      frontTitle: { en: 'Shower of Blessings', hi: 'आशीर्वाद की वर्षा' },
      backNote: {
        en: 'Two families united as one joyful story.',
        hi: 'दो परिवारों का एक आनंदमय मिलन।',
      },
    },
  ],

  events: [
    {
      id: 'haldi',
      theme: 'scene-haldi',
      image: haldiCelebration,
      title: {
        en: 'Haldi Ceremony',
        hi: 'शुभ हल्दी समारोह',
      },
      date: {
        en: '16 February 2027',
        hi: '16 फ़रवरी 2027',
      },
      time: {
        en: '10:30 AM Onwards',
        hi: 'प्रातः 10:30 बजे से',
      },
      venue: {
        en: 'Surya Mahal Garden Courtyard',
        hi: 'सूर्य महल उद्यान आँगन',
      },
      dress: {
        en: 'Sunlit Marigold Yellow & Ivory',
        hi: 'सुनहरा पीला एवं आइवरी परिधान',
      },
      description: {
        en: 'A radiant morning bathed in marigold petals, sacred turmeric blessings, folk melodies, and joyful laughter under the open Rajasthan sky.',
        hi: 'गेंदे के फूलों, शुभ हल्दी के तिलक, लोकगीतों और खुशियों से सजी सुनहरी सुबह।',
      },
    },
    {
      id: 'mehendi',
      theme: 'scene-mehendi',
      image: mehendiHands,
      title: {
        en: 'Mehendi Ceremony',
        hi: 'मेहंदी उत्सव',
      },
      date: {
        en: '16 February 2027',
        hi: '16 फ़रवरी 2027',
      },
      time: {
        en: '4:00 PM Onwards',
        hi: 'सायं 4:00 बजे से',
      },
      venue: {
        en: 'Sheesh Mahal Verandah',
        hi: 'शीश महल बरामदा',
      },
      dress: {
        en: 'Emerald Green, Gold & Festive Prints',
        hi: 'हरा, स्वर्ण एवं उत्सवी परिधान',
      },
      description: {
        en: 'Intricate bridal henna, traditional bangle stalls, cool rose sherbet, and acoustic melodies as afternoon light paints the palace arches.',
        hi: 'रचावटी मेहंदी, पारंपरिक चूड़ियों का श्रृंगार, गुलाब शरबत और मधुर संगीत से सजी दोपहर।',
      },
    },
    {
      id: 'sangeet',
      theme: 'scene-sangeet',
      image: sangeetNight,
      title: {
        en: 'Sangeet Night',
        hi: 'शाही संगीत संध्या',
      },
      date: {
        en: '17 February 2027',
        hi: '17 फ़रवरी 2027',
      },
      time: {
        en: '7:30 PM Onwards',
        hi: 'रात्रि 7:30 बजे से',
      },
      venue: {
        en: 'Zenana Mahal Grand Terrace',
        hi: 'जनाना महल भव्य प्रांगण',
      },
      dress: {
        en: 'Royal Maroon, Jewel Tones & Shimmer',
        hi: 'शाही पारंपरिक एवं इंडो-वेस्टर्न परिधान',
      },
      description: {
        en: 'An enchanting twilight of choreographed family dances, live Sufi rhythms, and starlit celebration beneath crystal chandeliers.',
        hi: 'झिलमिलाते झूमरों के नीचे परिवारों के नृत्य, सूफ़ी संगीत और अविस्मरणीय जश्न की रात।',
      },
    },
    {
      id: 'wedding',
      theme: 'scene-wedding',
      image: weddingFireRitual,
      secondaryImage: floralMandap,
      title: {
        en: 'Wedding Ceremony',
        hi: 'पाणिग्रहण शुभ विवाह',
      },
      date: {
        en: '18 February 2027',
        hi: '18 फ़रवरी 2027',
      },
      time: {
        en: '7:00 PM — Sacred Muhurat',
        hi: 'सायं 7:00 बजे — शुभ मुहूर्त',
      },
      venue: {
        en: 'The Lotus Mandap, Lakefront Courtyard',
        hi: 'कमल मंडप, झील तटीय आँगन',
      },
      dress: {
        en: 'Traditional Indian Royal Couture',
        hi: 'पारंपरिक भारतीय शाही परिधान',
      },
      description: {
        en: 'The royal Baraat procession arrives to shehnai notes, followed by Varmala and the seven sacred vows beside the ceremonial fire.',
        hi: 'शहनाई की मंगल ध्वनि के साथ बारात आगमन, वरमाला और पवित्र अग्नि के समक्ष सात फेरों का दिव्य संगम।',
      },
    },
    {
      id: 'reception',
      theme: 'scene-reception',
      image: grandReception,
      title: {
        en: 'Royal Reception',
        hi: 'शाही स्वागत समारोह',
      },
      date: {
        en: '19 February 2027',
        hi: '19 फ़रवरी 2027',
      },
      time: {
        en: '8:00 PM Onwards',
        hi: 'रात्रि 8:00 बजे से',
      },
      venue: {
        en: 'Durbar Hall & Candlelit Lawns',
        hi: 'दरबार हॉल एवं दीप सज्जित उद्यान',
      },
      dress: {
        en: 'Champagne Gold & Heritage Formals',
        hi: 'औपचारिक शाही परिधान',
      },
      description: {
        en: 'A grand celebratory banquet of royal Rajasthani cuisine, warm toasts, and blessings as we step into our life together.',
        hi: 'शाही व्यंजनों, शुभकामनाओं और आत्मीय मिलन के साथ हमारे नए सफ़र का भव्य स्वागत समारोह।',
      },
    },
  ],

  gallery: [
    {
      id: 'gal-couple-wide',
      src: wideCouple,
      fallback: romanticCouple,
      depth: 'front',
      category: { en: 'Couple Portrait', hi: 'युगल छवि' },
      caption: { en: 'Golden Hour Beneath Carved Arches', hi: 'नक्काशीदार मेहराबों के नीचे सुनहरी शाम' },
    },
    {
      id: 'gal-bride',
      src: bridePortrait,
      fallback: wideCouple,
      depth: 'mid',
      category: { en: 'Bride Portrait', hi: 'वधू श्रृंगार' },
      caption: { en: 'Crimson Silk & Heirloom Kundan', hi: 'लाल लहंगा और कुंदन आभूषण' },
    },
    {
      id: 'gal-groom',
      src: groomPortrait,
      fallback: wideCouple,
      depth: 'back',
      category: { en: 'Groom Portrait', hi: 'वर छवि' },
      caption: { en: 'Ivory Sherwani & Royal Safa', hi: 'आइवरी शेरवानी और शाही साफ़ा' },
    },
    {
      id: 'gal-mandap',
      src: floralMandap,
      fallback: wideRoyalVenue,
      depth: 'front',
      category: { en: 'Floral Mandap', hi: 'पुष्प मंडप' },
      caption: { en: 'Chandeliers & Sacred Blossoms', hi: 'पुष्प एवं झूमर से सुसज्जित मंडप' },
    },
    {
      id: 'gal-haldi',
      src: wideHaldi,
      fallback: haldiCelebration,
      depth: 'mid',
      category: { en: 'Haldi Ceremony', hi: 'हल्दी उत्सव' },
      caption: { en: 'Marigold & Turmeric Morning', hi: 'गेंदे और हल्दी की सुनहरी सुबह' },
    },
    {
      id: 'gal-mehendi',
      src: wideMehendi,
      fallback: mehendiHands,
      depth: 'back',
      category: { en: 'Mehendi', hi: 'मेहंदी' },
      caption: { en: 'Intricate Rajasthani Henna Art', hi: 'राजस्थानी मेहंदी की कलाकारी' },
    },
    {
      id: 'gal-sangeet',
      src: wideSangeet,
      fallback: sangeetNight,
      depth: 'front',
      category: { en: 'Sangeet Night', hi: 'संगीत संध्या' },
      caption: { en: 'Lanterns, Music & Palace Lights', hi: 'दीप, संगीत और महल की रोशनी' },
    },
    {
      id: 'gal-ceremony',
      src: weddingFireRitual,
      fallback: wideFamily,
      depth: 'mid',
      category: { en: 'Sacred Agni', hi: 'शुभ विवाह' },
      caption: { en: 'Seven Vows Beside the Fire', hi: 'पवित्र अग्नि और सात वचन' },
    },
    {
      id: 'gal-palace',
      src: palaceAtDusk,
      fallback: wideRoyalVenue,
      depth: 'back',
      category: { en: 'Royal Palace', hi: 'शाही महल' },
      caption: { en: 'Twilight Reflections at the Palace', hi: 'गोधूलि बेला में शाही महल' },
    },
    {
      id: 'gal-jewellery',
      src: bridalJewellery,
      fallback: wideEngagement,
      depth: 'mid',
      category: { en: 'Heirloom Jewels', hi: 'शाही आभूषण' },
      caption: { en: 'Kundan & Bridal Adornments', hi: 'पारंपरिक स्वर्ण आभूषण' },
    },
    {
      id: 'gal-florals',
      src: roseCandleDecor,
      fallback: wideEngagement,
      depth: 'front',
      category: { en: 'Royal Florals', hi: 'पुष्प सज्जा' },
      caption: { en: 'Rose Petals & Candlelit Tables', hi: 'गुलाब की पंखुड़ियाँ और दीप सज्जा' },
    },
    {
      id: 'gal-family',
      src: wideFamily,
      fallback: romanticCouple,
      depth: 'mid',
      category: { en: 'Celebrations', hi: 'परिवार संग उत्सव' },
      caption: { en: 'Shower of Blessings & Petals', hi: 'आशीर्वाद और पुष्प वर्षा' },
    },
  ],
}

export const translations = {
  en: {
    nav: [
      { id: 'home', label: 'Home' },
      { id: 'story', label: 'Our Story' },
      { id: 'couple', label: 'The Couple' },
      { id: 'events', label: 'Celebrations' },
      { id: 'gallery', label: 'Gallery' },
      { id: 'rsvp', label: 'RSVP' },
    ],
    langToggle: 'हिंदी',
    musicPlay: 'Play Music',
    musicPause: 'Pause Music',
    hero: {
      templeEyebrow: '|| Shree Ram Janmabhoomi Blessings · Ayodhya ||',
      ramBlessing: 'Together With The Blessings Of Lord Shri Ram',
      cta: 'Enter Royal Celebration',
      scrollHint: 'Scroll to travel into the royal palace',
    },
    intro: {
      eyebrow: 'Entering the Royal Palace',
      heading: 'Two Souls, One Divine Journey',
      inviteLine: 'With the blessings of our families, we invite you to celebrate our forever.',
      subline: 'दो दिलों का मिलन, दो परिवारों का संगम।',
      paragraph1:
        'As the morning sun crowns the sacred spires of Ayodhya, our journey moves into Udaipur’s marble courtyards — where candlelight shimmers beneath golden chandeliers and generations gather in love.',
      paragraph2:
        'Every step forward brings together heritage, sacred vows, and heartfelt hospitality. Join us for three unforgettable days of devotion, melody, and royal celebration.',
    },
    couple: {
      eyebrow: 'Written in Destiny',
      heading: 'The Bride & The Groom',
      brideLabel: 'The Bride',
      groomLabel: 'The Groom',
      connectorTitle: 'Two Hearts, One Sacred Promise',
      connectorSub: 'एक नई शुरुआत, सात जन्मों का साथ।',
    },
    story: {
      eyebrow: 'A Royal Fairytale',
      heading: 'Every Love Story Has a Beginning...',
      lead: 'Scroll through five chapters of destiny, devotion, and timeless romance.',
      polaroidHeading: 'Floating Polaroid Memories',
      polaroidHint: 'Hover or tap a Polaroid to flip the memory',
      finaleLine: 'Two Souls, One Beautiful Journey, Forever Begins Here.',
    },
    events: {
      eyebrow: 'Immersive Celebrations',
      heading: 'Wedding Celebrations',
      lead: 'Five distinct royal atmospheres — from sunlit turmeric mornings to starlit palace vows.',
      dateLabel: 'Date',
      timeLabel: 'Time',
      venueLabel: 'Venue',
      attireLabel: 'Attire',
    },
    venue: {
      eyebrow: 'The Royal Sanctuary',
      heading: 'Royal Wedding Venue',
      highlightsTitle: 'Palace Highlights',
      cta: 'View Location',
    },
    gallery: {
      eyebrow: '3D Exhibition Gallery',
      heading: 'Floating Memories',
      lead: 'Explore layered portraits, sacred rituals, and gilded palace moments in 3D perspective.',
      close: 'Close gallery view',
      prev: 'Previous photograph',
      next: 'Next photograph',
    },
    countdown: {
      eyebrow: 'Counting Every Sacred Second',
      heading: 'Until Our Forever Begins',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      completed: 'The Wedding Celebrations Have Begun!',
    },
    rsvp: {
      eyebrow: 'Kindly Respond',
      heading: 'Digital RSVP',
      lead: 'Your presence and blessings are the finest gift we could ask for. Please confirm your attendance by 15 January 2027.',
      nameLabel: 'Guest Full Name',
      namePlaceholder: 'Enter your full name',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      guestsLabel: 'Number of Guests',
      attendanceLabel: 'Attendance Confirmation',
      accept: 'Joyfully Accept',
      decline: 'Regretfully Decline',
      messageLabel: 'Blessings or Message (Optional)',
      messagePlaceholder: 'Share your wishes or dietary notes for the couple...',
      submit: 'Confirm RSVP',
      errors: {
        name: 'Please enter your full name.',
        email: 'Please enter a valid email address.',
        attendance: 'Please select whether you will be attending.',
      },
      successAcceptTitle: 'With Joyful Hearts, We Await You',
      successDeclineTitle: 'Thank You for Letting Us Know',
      successAcceptBody:
        'Thank you, {name}. Your response for {guests} guest(s) has been beautifully recorded for this invitation preview. You will remain in our hearts throughout the festivities.',
      successDeclineBody:
        'Thank you, {name}. We will deeply miss your presence in Udaipur and carry your warm blessings into our new beginning.',
      sendEmailOption: 'Open in Email App',
      editResponse: 'Update Response',
    },
    footer: {
      eyebrow: 'Together With The Blessings Of Lord Shri Ram',
      quote: 'With the blessings of our families, we invite you to celebrate the beginning of our forever.',
      copyright: 'The Royal Wedding Chronicles · Crafted in 3D with Devotion & Heritage',
    },
  },
  hi: {
    nav: [
      { id: 'home', label: 'मुख्य पृष्ठ' },
      { id: 'story', label: 'हमारी कहानी' },
      { id: 'couple', label: 'वर-वधू' },
      { id: 'events', label: 'समारोह' },
      { id: 'gallery', label: 'गैलरी' },
      { id: 'rsvp', label: 'उत्तर दें' },
    ],
    langToggle: 'English',
    musicPlay: 'संगीत चलाएँ',
    musicPause: 'संगीत रोकें',
    hero: {
      templeEyebrow: '|| श्री राम जन्मभूमि आशीर्वाद · अयोध्या ||',
      ramBlessing: 'प्रभु श्री राम के पावन आशीर्वाद के साथ',
      cta: 'शाही उत्सव में प्रवेश करें',
      scrollHint: 'राजमहल की यात्रा के लिए नीचे स्क्रॉल करें',
    },
    intro: {
      eyebrow: 'राजमहल में प्रवेश',
      heading: 'दो आत्माएँ, एक दिव्य सफ़र',
      inviteLine: 'अपने परिवारों के आशीर्वाद के साथ, हम आपको हमारे सदा के साथ का जश्न मनाने के लिए आमंत्रित करते हैं।',
      subline: 'दो दिलों का मिलन, दो परिवारों का संगम।',
      paragraph1:
        'अयोध्या के पावन शिखरों पर सूर्योदय की किरणों के साथ हमारी यात्रा उदयपुर के संगमरमर आँगनों में प्रवेश करती है — जहाँ स्वर्णिम झूमरों के नीचे प्रेम और परंपरा का संगम होता है।',
      paragraph2:
        'हर कदम के साथ संस्कृति, पवित्र मंत्रों और शाही आतिथ्य का अनुभव करें। भक्ति, संगीत और आनंद के इस तीन दिवसीय उत्सव में सपरिवार पधारें।',
    },
    couple: {
      eyebrow: 'भाग्य का संगम',
      heading: 'वधू एवं वर',
      brideLabel: 'सौ. कां. वधू',
      groomLabel: 'चि. वर',
      connectorTitle: 'दो हृदय, एक पावन वचन',
      connectorSub: 'एक नई शुरुआत, सात जन्मों का साथ।',
    },
    story: {
      eyebrow: 'एक शाही प्रेम गाथा',
      heading: 'हर प्रेम कहानी की एक शुरुआत होती है...',
      lead: 'भाग्य, समर्पण और अनंत प्रेम के पाँच पावन अध्यायों का सफ़र।',
      polaroidHeading: 'अनमोल यादों के पल',
      polaroidHint: 'याद पढ़ने के लिए तस्वीर पर टैप करें',
      finaleLine: 'दो आत्माएँ, एक खूबसूरत सफ़र, सदा का साथ यहीं से शुरू होता है।',
    },
    events: {
      eyebrow: 'भव्य उत्सव श्रृंखला',
      heading: 'विवाह समारोह',
      lead: 'हल्दी की सुनहरी धूप से लेकर दीपों से सजे मंडप तक पाँच अनूठे उत्सव।',
      dateLabel: 'दिनांक',
      timeLabel: 'समय',
      venueLabel: 'स्थान',
      attireLabel: 'पहनावा',
    },
    venue: {
      eyebrow: 'शाही विवाह धाम',
      heading: 'शुभ विवाह स्थल',
      highlightsTitle: 'महल की विशेषताएँ',
      cta: 'स्थान देखें',
    },
    gallery: {
      eyebrow: '3D स्मृति प्रदर्शनी',
      heading: 'अनमोल यादें',
      lead: 'पावन रस्मों, शाही सज्जा और यादगार पलों की त्रि-आयामी झलक।',
      close: 'बंद करें',
      prev: 'पिछली तस्वीर',
      next: 'अगली तस्वीर',
    },
    countdown: {
      eyebrow: 'शुभ घड़ी की प्रतीक्षा',
      heading: 'मिलन के पावन क्षणों तक',
      days: 'दिन',
      hours: 'घंटे',
      minutes: 'मिनट',
      seconds: 'सेकंड',
      completed: 'शुभ विवाह उत्सव प्रारंभ हो चुका है!',
    },
    rsvp: {
      eyebrow: 'कृपया अपनी स्वीकृति दें',
      heading: 'डिजिटल RSVP',
      lead: 'आपकी उपस्थिति और आशीर्वाद हमारे लिए सबसे बड़ा उपहार है। कृपया 15 जनवरी 2027 तक अपनी उपस्थिति की सूचना दें।',
      nameLabel: 'अतिथि का पूरा नाम',
      namePlaceholder: 'अपना पूरा नाम लिखें',
      emailLabel: 'ईमेल पता',
      emailPlaceholder: 'you@example.com',
      guestsLabel: 'मेहमानों की संख्या',
      attendanceLabel: 'उपस्थिति की पुष्टि',
      accept: 'हर्षपूर्वक आएँगे',
      decline: 'क्षमा, आना संभव नहीं',
      messageLabel: 'वर-वधू के लिए आशीर्वाद संदेश (वैकल्पिक)',
      messagePlaceholder: 'अपनी शुभकामनाएँ या विशेष सुझाव लिखें...',
      submit: 'उत्तर भेजें',
      errors: {
        name: 'कृपया अपना पूरा नाम दर्ज करें।',
        email: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
        attendance: 'कृपया अपनी उपस्थिति का विकल्प चुनें।',
      },
      successAcceptTitle: 'हम हर्षपूर्वक आपकी प्रतीक्षा कर रहे हैं',
      successDeclineTitle: 'आपकी सूचना के लिए धन्यवाद',
      successAcceptBody:
        'धन्यवाद {name} जी। {guests} अतिथि के लिए आपका उत्तर इस निमंत्रण में सहेज लिया गया है। उत्सव में आपका स्नेह सदैव साथ रहेगा।',
      successDeclineBody:
        'धन्यवाद {name} जी। उदयपुर में आपकी कमी खलेगी, और आपका स्नेह व आशीर्वाद हमारे लिए सदैव अमूल्य रहेगा।',
      sendEmailOption: 'ईमेल द्वारा भेजें',
      editResponse: 'उत्तर बदलें',
    },
    footer: {
      eyebrow: 'प्रभु श्री राम के पावन आशीर्वाद के साथ',
      quote: 'अपने परिवारों के आशीर्वाद के साथ, हम आपको हमारे सदा के साथ की शुरुआत का जश्न मनाने के लिए आमंत्रित करते हैं।',
      copyright: 'द रॉयल वेडिंग क्रॉनिकल्स · 3D तकनीक एवं परंपरा के साथ निर्मित',
    },
  },
}
