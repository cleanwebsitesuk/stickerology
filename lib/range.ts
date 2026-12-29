export const RANGE: {
  label: string;
  /** Very pale backdrop shown while this group is in view. */
  tint: string;
  signs: { file: string; alt: string }[];
}[] = [
  {
    label: "Property",
    tint: "bg-panel",
    signs: [
      { file: "dogs", alt: "Caution, dogs" },
      { file: "windowalarm", alt: "Warning, this window is alarmed" },
      { file: "fence", alt: "Do not climb the fence" },
      { file: "cctv", alt: "Entry implies consent to CCTV recording" },
      { file: "ice", alt: "Caution, ice on path" },
      { file: "hedgehogs", alt: "Caution, hedgehogs crossing" },
      { file: "stairs", alt: "Caution, steep stairs" },
    ],
  },
  {
    label: "Parking",
    tint: "bg-[#e4eefa]",
    signs: [
      { file: "children", alt: "Slow down, children and pets at play" },
      { file: "turning", alt: "Private road, no turning beyond this point" },
      { file: "evpoint", alt: "EV charging point" },
      { file: "mph5", alt: "5 mph site speed limit" },
      { file: "ev", alt: "Reserved for electric vehicles" },
      { file: "mph20", alt: "20 mph speed limit" },
      { file: "bicycle", alt: "Bicycle parking" },
      { file: "hgv", alt: "No access for HGVs" },
    ],
  },
  {
    label: "Shops and offices",
    tint: "bg-[#e6f2ec]",
    signs: [
      { file: "staffonly", alt: "Stop, staff only" },
      { file: "servedwait", alt: "Please wait here to be served" },
      { file: "extinguisher", alt: "Fire extinguisher" },
      { file: "firstaid", alt: "First aid box" },
      { file: "unaccompanied", alt: "No unaccompanied visitors" },
      { file: "reception", alt: "Visitors must report to reception" },
      { file: "assembly", alt: "Emergency assembly point" },
    ],
  },
  {
    label: "Kitchens",
    tint: "bg-[#f8ecec]",
    signs: [
      { file: "washhands", alt: "Wash your hands before commencing work" },
      { file: "nuts", alt: "Allergy alert, nuts in this area" },
      { file: "glutenfree", alt: "Gluten-free fryer" },
      { file: "vegetables", alt: "Vegetables only" },
      { file: "cooked", alt: "Cooked meat only" },
      { file: "rawmeat", alt: "Raw meat only" },
    ],
  },
  {
    label: "Sites and farms",
    tint: "bg-[#efeeea]",
    signs: [
      { file: "workprogress", alt: "Caution, work in progress" },
      { file: "scaffold", alt: "Keep off scaffolding" },
      { file: "seatbelts", alt: "Seatbelts must be worn" },
      { file: "footpath", alt: "Public footpath ahead" },
      { file: "horses", alt: "Horses, pass slow and wide" },
      { file: "respirators", alt: "Respirators must be worn in this area" },
      { file: "sheep", alt: "Warning, sheep and lambs" },
      { file: "pedestrians", alt: "Pedestrians must use this route" },
      { file: "patrol", alt: "Security guards on patrol" },
    ],
  },
];
