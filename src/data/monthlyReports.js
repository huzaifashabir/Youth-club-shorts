/**
 * ============================================================================
 *  MONTHLY REPORTS: the only file you edit each month
 * ============================================================================
 *
 * HOW TO ADD A NEW MONTH
 *  1. Copy the last entry (from `{` to `},`) and paste it at the end of the list.
 *  2. Change id, month, year, total, spend, left and the cases.
 *  3. Run `npm run validate`, then `npm run build` and deploy (or just push to GitHub).
 *
 * FIELDS
 *  id       unique, lowercase: "<month>-<year>", e.g. "december-2026"
 *  month    full English month name: "December"
 *  year     number: 2026
 *  published  true to show it, false to keep a draft hidden
 *  total    "Total": the money available that month (plain number, no commas)
 *  spend    "Spend": how much was spent
 *  left     "Left": what remains (it is carried into the next month)
 *  cases    one line per case, written exactly as you like, in Roman Urdu.
 *           If a line STARTS with an amount ("7,000 ka rashan ...") the site shows it in bold
 *           and uses it to check that your lines add up to `spend`.
 *           Each line is counted as one case. A line may also be { text: '...', amount: 7000 }.
 *  note     optional sentence shown under the cases (e.g. "money kept for next month")
 *
 * NOTES
 *  - Use [] for cases when nothing was spent, and put the reason in `note`.
 *  - The validator warns (it never silently changes anything) when:
 *      left is not total - spend, or the amounts in the cases do not add up to spend.
 *  - Overall figures on the website (total spent, cases, left now) are calculated from this file.
 * ============================================================================
 */
const monthlyReports = [
  { id: 'march-2024', month: 'March', year: 2024, published: true, total: 22500, spend: 21000, left: 1500,
    cases: [
      "7,000 ka rashan ek family ko diya",
      "7,000 ka rashan ek family ko diya",
      "7,000 ka rashan ek family ko diya",
    ],
  },
  { id: 'april-2024', month: 'April', year: 2024, published: true, total: 47800, spend: 47000, left: 800,
    cases: [
      "3 Ulma-e-Kiram ki madad ki gayi",
      "7 families ki madad ki gayi",
    ],
  },
  { id: 'may-2024', month: 'May', year: 2024, published: true, total: 10000, spend: 10000, left: 0,
    cases: [
      "10,000 masjid ke UPS ki batteriyon ke liye diye",
    ],
  },
  { id: 'june-2024', month: 'June', year: 2024, published: true, total: 22500, spend: 22500, left: 0,
    cases: [
      "5,000 ek family ko diye",
      "5,000 ek family ko diye",
      "5,000 ek family ko diye",
      "2,500 ek family ko diye",
      "2,500 ek family ko diye",
      "1,500 ek bewa aurat ko diye",
      "1,000 ek yateem bachi ko diye",
    ],
  },
  { id: 'july-2024', month: 'July', year: 2024, published: true, total: 12500, spend: 12500, left: 0,
    cases: [
      "12,500 se washing machine (dryer ke saath) li aur ek zarooratmand larki ko di jiski shadi thi",
    ],
  },
  { id: 'august-2024', month: 'August', year: 2024, published: true, total: 23000, spend: 23000, left: 0,
    cases: [
      "6,000 ek be-sahara aurat ko diye",
      "7,000 ek bewa aurat ko diye",
      "5,000 masjid ke liye nal (tuti) khareed kar diye",
      "5,000 ek gareeb bachi ki shadi mein diye",
    ],
  },
  { id: 'september-2024', month: 'September', year: 2024, published: true, total: 23000, spend: 22500, left: 500,
    cases: [
      "10,000 ek mustahiq family ko diye",
      "10,000 ek mustahiq family ko diye",
      "2,500 ek bewa aurat ko diye",
    ],
  },
  { id: 'october-2024', month: 'October', year: 2024, published: true, total: 16500, spend: 16500, left: 0,
    cases: [
      "5,000 ek bewa aurat ko diye",
      "11,500 madrase mein diye: 1,500 dastarkhwan ke liye aur baqi solar lagwane mein",
    ],
  },
  { id: 'november-2024', month: 'November', year: 2024, published: true, total: 26000, spend: 26000, left: 0,
    cases: [
      "11,000 ek mustahiq larki ki shadi mein diye",
      "5,000 ek safeed posh aurat ko diye jinke paas ilaaj ke paise nahi the",
      "5,000 ek mareeza aurat ko diye jo 2 mahine se charpai par thin",
      "5,000 ek yateem bachay ke school uniform wagaira ke liye diye",
    ],
  },
  { id: 'december-2024', month: 'December', year: 2024, published: true, total: 40000, spend: 0, left: 40000,
    cases: [],
    note: "Rakam agle mahine ke liye rakhi gayi, kyunke wahan ek aham case tha",
  },
  { id: 'january-2025', month: 'January', year: 2025, published: true, total: 80098, spend: 36200, left: 43898,
    cases: [
      "20,200 ek family ko diye jinke paas khane ko kuch nahi tha aur rehne ke liye sirf charpai thi. Unhein charpai, kambal, rashan wagaira le kar diya",
      "10,000 ek safeed posh family ko diye",
      "5,000 ek bewa khatoon ko diye",
      "1,000 ek Baji ko white board le kar diya, taake wo bachon aur mohalle ki auraton ko Quran parha saken",
    ],
  },
  { id: 'february-2025', month: 'February', year: 2025, published: true, total: 105769, spend: 98200, left: 7569,
    cases: [
      "Bachon ke Quran parhne wale ghar mein solar lagwaya, jahan wo muft Quran parhte hain",
    ],
  },
  { id: 'march-2025', month: 'March', year: 2025, published: true, total: 38000, spend: 34000, left: 4000,
    cases: [
      "5,000 ek mustahiq family ko cash diye",
      "5,000 ek mustahiq family ko cash diye",
      "5,000 ek mustahiq family ko cash diye",
      "5,000 ek mustahiq family ko cash diye",
      "3,000 ek family ko cash diye",
      "3,000 madrase mein diye",
      "4,000 ek hafiz-e-Quran bhai ko diye jo mazdoori karte hain",
      "4,000 ek ek hazar kar ke 4 afraad tak pohnchaye",
    ],
  },
  { id: 'april-2025', month: 'April', year: 2025, published: true, total: 63500, spend: 63500, left: 0,
    cases: [
      "Poori rakam Falasteen ke liye di. Hum ne khud ja kar Alkhidmat Foundation ke ek member ko cash di, jo bharosemand the",
    ],
  },
  { id: 'may-2025', month: 'May', year: 2025, published: true, total: 25500, spend: 0, left: 25500,
    cases: [],
    note: "Rakam istemal nahi ki, jama rakhi taake agle mahine ke saath mila li jaye",
  },
  { id: 'june-2025', month: 'June', year: 2025, published: true, total: 46770, spend: 41400, left: 5370,
    cases: [
      "25,500 masjid ke wuzu khane ki tameer mein diye",
      "4,900 ka pankha le kar ek zarooratmand family ko diya",
      "11,000 ka saaman le kar ek safeed posh family ko diya",
    ],
  },
  { id: 'july-2025', month: 'July', year: 2025, published: true, total: 49000, spend: 49000, left: 0,
    cases: [
      "10,000 ka rashan le kar ek bewa aurat ko diya jinka kamane wala koi nahi",
      "10,000 ka rashan ek zarooratmand aurat ko diya",
      "10,000 ka rashan le kar ek ghar ko diya jo pichhle 4 mahine se berozgaari ka shikar hai",
      "10,000 ka rashan ek mareez shakhs ke ghar mein diya",
      "9,000 ka rashan ek bewa maa ko diya jinka kamane wala koi nahi",
    ],
  },
  { id: 'august-2025', month: 'August', year: 2025, published: true, total: 40000, spend: 40000, left: 0,
    cases: [
      "6,000 ek nojawan larke ko diye jo ghar ka kamane wala hai aur jise ilaaj ki zaroorat hai",
      "5,000 ek bewa aurat ko diye taake wo beti ki fees ada kar saken",
      "10,000 ka rashan ek safeed posh ghar mein diya",
      "10,000 ka rashan ek mustahiq family ko diya",
      "9,000 ka rashan ek family ko diya jo gaon mein nayi hai aur tent mein reh rahi hai",
    ],
  },
  { id: 'september-2025', month: 'September', year: 2025, published: true, total: 60000, spend: 60000, left: 0,
    cases: [
      "10,000 ek yateem bachi ki fees wagaira aur ek zarooratmand nojawan ke liye diye",
      "50,000 zair-e-tameer masjid mein diye, jiska fund khatam ho gaya tha aur isi wajah se kaam ruk gaya tha",
    ],
  },
  { id: 'october-2025', month: 'October', year: 2025, published: true, total: 55000, spend: 55000, left: 0,
    cases: [
      "10,000 ek safeed posh khandan ko diye",
      "8,000 ek safeed posh family ko diye",
      "10,000 ka rashan ek safeed posh family ko diya",
      "27,000 ka qaleen aur foam wagaira khareed kar khud madrase tak pohnchaya",
    ],
  },
  { id: 'november-2025', month: 'November', year: 2025, published: true, total: 41200, spend: 41200, left: 0,
    cases: [
      "10,000 ka rashan le kar ek bewa aurat aur unki bachi ko diya",
      "10,000 cash ek safeed posh khandan ko diye jinhein zaroorat thi",
      "10,000 ka rashan ek bimar ghar mein diya jinki halat bohat kharab thi",
      "3,000 ki books le kar ek yateem bachi ko di",
      "8,200 ki adwiyat le kar ek zarooratmand bhai ko di",
    ],
  },
  { id: 'december-2025', month: 'December', year: 2025, published: true, total: 73250, spend: 57250, left: 16000,
    cases: [
      "12,000 ka carpet ke neeche ka foam le kar bachiyon ke madrase mein diya",
      "10,000 ek mareez ke tests ke liye diye",
      "20,000 cash ek mazdoor bhai ko diye jinki biwi bohat bimar hain aur ilaaj ki zaroorat thi",
      "9,400 ka rashan ek safeed posh ghar mein diya",
      "5,850 masjid mein chatai'on ke liye diye, jahan namaz ada karenge",
    ],
  },
  { id: 'january-2026', month: 'January', year: 2026, published: true, total: 79730, spend: 52000, left: 27730,
    cases: [
      "10,000 ka rashan le kar ek zaeef khatoon ko diya jinka koi sahara nahi tha",
      "10,000 ka rashan le kar ek zarooratmand khatoon ko diya",
      "15,000 cash ek family ko diye jinki ghar ki khatoon hospital mein admit thin aur paise nahi the",
      "9,000 ka rashan ek safeed posh khandan ko diya",
      "8,000 inmein se 3,000 se gas bharwayi taake madrase ki bachiyan garam pani se wuzu wagaira kar saken, aur 5,000 se un bachiyon ki fees di jo ada nahi kar sakti thin",
    ],
  },
  { id: 'february-2026', month: 'February', year: 2026, published: true, total: 98000, spend: 84000, left: 14000,
    cases: [
      "10,000 ka rashan ek safeed posh khandan ko diya",
      "10,000 ka rashan ek safeed posh khandan ko diya",
      "10,000 ka rashan ek bewa ko diya jo apni beti ke saath rehti hain",
      "10,000 ka rashan ek zarooratmand khandan ko diya",
      "10,000 ka rashan ek safeed posh khandan ko diya",
      "9,000 ka rashan ek safeed posh khandan ko diya",
      "9,000 ka rashan ek safeed posh khandan ko diya",
      "10,000 ka rashan ek safeed posh khandan ko diya",
      "6,000 ki topiyan aur dusri cheezein masjid mein di",
    ],
  },
  { id: 'march-2026', month: 'March', year: 2026, published: true, total: 80000, spend: 72000, left: 8000,
    cases: [
      "50,000 ek zarooratmand behan ko diye jinka koi sahara nahi tha. Wo dukan chala rahi thin lekin stock nahi tha, unhein freezer aur stock wagaira le kar diya",
      "8,500 ka rashan ek safeed posh ghar mein diya",
      "13,500 ek safeed posh ghar ko diye, jin mein se 8,500 ka rashan aur 5,000 cash diya",
    ],
  },
  { id: 'april-2026', month: 'April', year: 2026, published: true, total: 38000, spend: 32300, left: 5700,
    cases: [
      "10,000 ek bewa khatoon ki dukan ka udhaar khatam kiya aur baqi rakam ka rashan unke ghar diya",
      "9,000 ek safeed posh gharane ke bachon ki fees ada ki, jo udhaar thi",
      "10,000 madrase ke talba ki kitabon mein diye",
      "3,300 masjid mein zaroorat ke tehat diye",
    ],
  },
  { id: 'may-2026', month: 'May', year: 2026, published: true, total: 36800, spend: 30000, left: 6800,
    cases: [
      "10,000 ka rashan ek bewa ko diya",
      "8,500 se do jagah garmi ke liye cooler lagwaye",
      "7,000 cash ek safeed posh family ko diye",
      "4,500 madrase ki bachiyon ki admission fees di",
    ],
  },
  { id: 'june-2026', month: 'June', year: 2026, published: true, total: 6800, spend: 0, left: 6800,
    cases: [],
    note: "Is mahine humne collection jama ki, taake agle mahine kisi aham case mein laga saken",
  },
  { id: 'july-2026', month: 'July', year: 2026, published: true, total: 49600, spend: 47000, left: 2600,
    cases: [
      "33,000 se gaon ki Jamia Masjid mein water cooler nasb kiya, jis se namazi bachay sab thanda pani pi saken",
      "7,200 ki books le kar madrase ke bachon ko di",
      "6,800 ka rashan le kar ek safeed posh khandan ko diya",
    ],
  },
  { id: 'august-2026', month: 'August', year: 2026, published: true, total: 30000, spend: 30000, left: 0,
    cases: [
      "10,000 cash ek safeed posh khandan ko diye",
      "10,000 ka rashan le kar ek zarooratmand khandan ko diya",
      "10,000 cash ek safeed posh jagah par diye",
    ],
  },
  { id: 'september-2026', month: 'September', year: 2026, published: true, total: 43000, spend: 43000, left: 0,
    cases: [
      "15,000 se 3 families ke bachon ki school fees, books wagaira ka kharcha kiya",
      "10,000 cash ek khandan ko diye jo qarz ke bojh tale tha",
      "8,000 cash ek safeed posh ghar ko diye jahan rashan tak nahi tha",
      "10,000 ek zarooratmand bachi ki shadi mein diye. Group ke ek member ne is shadi ke liye apna rakha hua shadi ka joda bhi donate kiya",
    ],
  },
  { id: 'october-2026', month: 'October', year: 2026, published: true, total: 169500, spend: 169500, left: 0,
    cases: [
      "10,000 cash ek safeed posh jagah par diye",
      "12,000 ka zaroori medical samaan le kar ek zarooratmand larke ko diya",
      "147,500 ki tiles mangwa kar masjid ka kaam shuru kiya",
    ],
  },
  { id: 'november-2026', month: 'November', year: 2026, published: true, total: 92100, spend: 47500, left: 44600,
    cases: [
      "10,000 ek safeed posh jagah par diye",
      "10,000 ek zarooratmand nojawan ki medicine ke liye diye",
      "27,500 masjid ki tiles ke jari kaam mein diye",
    ],
  },
];

export default monthlyReports;
