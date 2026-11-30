export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  published: string;
  photo: string;
  alt: string;
  caption: string;
  sections: { heading: string; paragraphs: string[] }[];
  status: string;
  sources: { label: string; href: string }[];
};

// Project notes. Keep design targets, simulations and physical measurements distinct.
export const POSTS: BlogPost[] = [
  {
    slug: "ultrasonic-transmit-and-receive-boards",
    title: "Why I separated the ultrasonic transmit and receive boards",
    description: "Eight switching channels, a small echo signal and the DC-bias fault I found on the bench.",
    category: "Ultrasonic sensing",
    published: "2026-12-01",
    photo: "acoustic_array",
    alt: "Eight-channel ultrasonic transmit board beside its separate receive front-end board",
    caption: "The built eight-channel transmit board and separate single-channel receiver.",
    sections: [
      {
        heading: "Two different jobs in the same instrument",
        paragraphs: [
          "My 40 kHz ultrasonic imager uses eight transmitters and one receiver. An ESP32 controls the firing times, and each transmitter has its own MOSFET switching channel. The receiver has to detect the much smaller echo after the transmitted burst.",
          "I put the transmit and receive circuits on separate boards with a star ground. This gives the switching stage and the analog front end a clear physical separation. The receiver board contains TL072 conditioning, an envelope detector and its own regulation.",
        ],
      },
      {
        heading: "The fault I found on the bench",
        paragraphs: [
          "During bench work, I found a DC-bias fault in the envelope detector that reduced the available receive dynamic range. I corrected that fault in the receive chain. It was a useful reminder to check the analog signal path before treating an unexpected image as a beamforming problem.",
          "Separating the boards also makes the signal chain easier to inspect: the transmit board creates the burst, while the receive board conditions the returning signal. A scan depends on both paths working correctly.",
        ],
      },
      {
        heading: "What the timing result tells me",
        paragraphs: [
          "The measured electrical firing-delay fit has an RMS error of 30.1 ns. This describes how closely the measured firing delays follow the intended schedule. It does not establish the acoustic phase error of every transducer or the accuracy of a complete image.",
          "The project page keeps the electrical timing result beside the scan images and range measurements. Each result answers a different question. I still need to treat transducer response, receive-chain behaviour and range calibration separately when interpreting a scan.",
        ],
      },
    ],
    status: "Built prototype with bench measurements. Electrical timing accuracy does not establish acoustic phase accuracy or general imaging performance.",
    sources: [{ label: "Ultrasonic imager: hardware, measurements and scan results", href: "/projects/ultrasonic-imager/" }],
  },
  {
    slug: "strokeband-integrated-and-modular-pcb",
    title: "StrokeBand: a compact PCB and a modular carrier",
    description: "How the integrated four-layer design differs from the larger two-layer module board.",
    category: "Wearable PCB design",
    published: "2026-12-01",
    photo: "pcb_strokeband",
    alt: "Design render of the compact StrokeBand PCB with its display and battery",
    caption: "Integrated StrokeBand design render. Display values are illustrative, not patient measurements.",
    sections: [
      {
        heading: "The compact integrated board",
        paragraphs: [
          "The integrated StrokeBand design fits 86 parts on a 46 × 36 mm four-layer PCB. It brings together an ESP32-S3, MAX30101 PPG sensor, AD8232 ECG front end, MPU-6050, OLED and microSD storage.",
          "Its USB-C charging circuit uses an MCP73831 with a load-sharing power path. Fitting sensing, storage and charging into this area makes placement and routing part of the system design. The completed work includes the layout and fabrication package.",
        ],
      },
      {
        heading: "The module-carrier version",
        paragraphs: [
          "StrokeBand-M is a separate 80 × 65 mm two-layer carrier. It uses plug-in modules for the ESP32-S3 and sensing functions, with OLED and microSD connections. A TP4056 charging module and a separate 3.3 V sensor regulator handle the power arrangement.",
          "This version gives the modules more space and makes them easier to assemble and access during bench work. Its prepared files include the carrier layout, Gerbers, parts list, pin map and enclosure CAD. The larger carrier should not be confused with the compact integrated PCB.",
        ],
      },
      {
        heading: "Where the work stands",
        paragraphs: [
          "The renders show the intended assembly and interface. The displayed vital signs are illustrative. They are not readings from a tested wearable or evidence of medical performance.",
          "Physical hardware checks and sensor validation remain ahead. Clinical validation would be a separate task. I describe these boards as completed design work and keep those validation steps separate from the files prepared for fabrication.",
        ],
      },
    ],
    status: "PCB design and fabrication files prepared. Physical sensor performance and clinical use have not been validated.",
    sources: [
      { label: "Integrated StrokeBand design record", href: "/projects/#wristband" },
      { label: "StrokeBand-M module-carrier design record", href: "/projects/#strokeband-m" },
    ],
  },
  {
    slug: "gan-charger-design-before-prototype",
    title: "My 65 W GaN charger: what is finished before the prototype",
    description: "The layout and simulation package is ready. Efficiency, temperature and isolation still need physical testing.",
    category: "Power electronics",
    published: "2026-12-01",
    photo: "pcb_gan_charger",
    alt: "3D layout render of the four-layer GaN USB-C charger PCB",
    caption: "GaN charger layout render. The 65 W output is a design target.",
    sections: [
      {
        heading: "The design target",
        paragraphs: [
          "This charger project targets 65 W USB-C PD output with an active-clamp flyback design using the UCC28782 and LMG2610. The PCB is 110 × 58 mm with four copper layers and 111 footprints.",
          "The design package includes the schematic, calculations, switching simulation, bill of materials, placement files and Gerbers. These files describe the planned converter and provide the information needed for fabrication and assembly.",
        ],
      },
      {
        heading: "What the layout checks cover",
        paragraphs: [
          "The PCB uses a 6.4 mm primary-to-secondary copper-spacing design rule, and the recorded design-rule check is clean. This is a check against the configured layout rules. It does not certify the insulation system or demonstrate safe operation of an assembled charger.",
          "The switching simulation is part of the design record. It helps examine the intended circuit behaviour under its model assumptions. Component variation, assembly quality and the real thermal arrangement still need to be checked on physical hardware.",
        ],
      },
      {
        heading: "What remains to be measured",
        paragraphs: [
          "The board has not been built or bench-tested. I do not have measured efficiency, output regulation or temperature results for this design. The 65 W rating remains a target until a prototype demonstrates it under defined conditions.",
          "Prototype testing and isolation assessment require suitable equipment and qualified supervision. I keep the project listed as design and simulation work so that a completed fabrication package is not mistaken for a tested charger.",
        ],
      },
    ],
    status: "Design and simulation only. No built prototype, measured efficiency, thermal results or isolation certification are claimed.",
    sources: [{ label: "GaN charger layout and design status", href: "/projects/#gan-charger" }],
  },
];

export function readingMinutes(post: BlogPost): number {
  const words = [post.description, ...post.sections.flatMap((section) => [section.heading, ...section.paragraphs])].join(" ").split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function postDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}
