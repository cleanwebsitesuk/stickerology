// Every sign here is a current listing, cropped from its full-size photo.
export const RANGE: {
  label: string;
  /** Very pale backdrop shown while this group is in view. */
  tint: string;
  signs: { file: string; alt: string }[];
}[] = [
  {
    label: "Doors and windows",
    tint: "bg-panel",
    signs: [
      { file: "windowalarm", alt: "Warning, this window is alarmed" },
      { file: "dogparking", alt: "Dog parking" },
      { file: "dooropens", alt: "Warning, door opens outwards" },
      { file: "loiter", alt: "No loitering" },
      { file: "powerdoor", alt: "Power assisted door" },
      { file: "leanglass", alt: "Do not lean on the glass" },
      { file: "bagsearch", alt: "Entry subject to search" },
      { file: "patrol", alt: "Security guards on patrol" },
    ],
  },
  {
    label: "Indoors",
    tint: "bg-[#e4eefa]",
    signs: [
      { file: "servedwait", alt: "Please wait here to be served" },
      { file: "staffonly", alt: "Stop, staff only" },
      { file: "waitarea", alt: "Waiting area" },
      { file: "stairs", alt: "Caution, steep stairs" },
      { file: "aisles", alt: "Keep aisles clear" },
      { file: "extinguisher", alt: "Fire extinguisher" },
      { file: "firstaid", alt: "First aid box" },
      { file: "workprogress", alt: "Caution, work in progress" },
    ],
  },
  {
    label: "Food and drink",
    tint: "bg-[#f8ecec]",
    signs: [
      { file: "nuts", alt: "Allergy alert, nuts in this area" },
      { file: "glutenfree", alt: "Gluten-free fryer" },
      { file: "sugarfree", alt: "Sugar-free" },
      { file: "dairyalert", alt: "Allergy alert, dairy in this area" },
      { file: "washhands", alt: "Wash your hands before commencing work" },
      { file: "rawmeat", alt: "Raw meat only" },
      { file: "vegetables", alt: "Vegetables only" },
      { file: "utensil", alt: "This sink is for utensil wash only" },
    ],
  },
  {
    label: "Vehicles and parking",
    tint: "bg-[#e6f2ec]",
    signs: [
      { file: "vehiclealarm", alt: "Warning, this vehicle is alarmed" },
      { file: "leanvehicle", alt: "Do not lean on the vehicles" },
      { file: "ebike", alt: "E-bike parking" },
      { file: "evpoint", alt: "EV charging point" },
      { file: "motorbike", alt: "No motorbike parking" },
      { file: "bicycle", alt: "Bicycle parking" },
      { file: "ev", alt: "Reserved for electric vehicles" },
      { file: "hgv", alt: "No access for HGVs" },
    ],
  },
  {
    label: "Homes and sites",
    tint: "bg-[#efeeea]",
    signs: [
      { file: "children", alt: "Slow down, children and pets at play" },
      { file: "dogs", alt: "Caution, dogs" },
      { file: "fence", alt: "Do not climb the fence" },
      { file: "scaffold", alt: "Keep off scaffolding" },
      { file: "pedestrians", alt: "Pedestrians must use this route" },
    ],
  },
];
