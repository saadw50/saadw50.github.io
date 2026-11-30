// Boards shown in the "PCB design" section, in display order. The grid takes any number of cards.
//
// TO ADD A BOARD
//   1. Put the photo in public/images/, for example public/images/board_buck.jpg (JPEG, any size).
//   2. Add { name: "board_buck", widths: [480, 800, 1200] } to JOBS in scripts/make-images.mjs,
//      then run `npm run images` to make the smaller copies phones download.
//   3. Copy this template into BOARDS below and fill it in. Only state facts you can show.
//
//   {
//     id: "buck",
//     kicker: "Power · DC-DC",                  // small copper label above the title
//     title: "Synchronous buck converter",
//     text: "One or two sentences: what the board does and one design decision you made.",
//     chips: ["2-layer", "KiCad"],               // short facts shown as chips
//     photo: {
//       name: "board_buck",                      // file name without .jpg
//       alt: "What the photo shows, for screen readers",
//       caption: "Caption shown when the photo is enlarged",
//       focus: "50% 50%",                        // which part stays visible in the 16:10 crop
//     },
//   },
//
// A board with no approved photo can use `diagram: "stackup"` instead of `photo`.

export type Board = {
  id: string;
  kicker: string;
  title: string;
  text: string;
  note?: string;
  chips: string[];
  photo?: { name: string; alt: string; caption: string; focus?: string };
  diagram?: "stackup";
};

export const BOARDS: Board[] = [
  {
    id: "tx",
    kicker: "Ultrasonic array · transmit",
    title: "8-channel transmit board",
    text: "Eight 40 kHz transducers in one row, each switched by its own MOSFET channel with a pull-down, driven from the ESP32 over a ribbon cable.",
    chips: ["8 channels", "TO-220 MOSFETs", "Through-hole"],
    photo: {
      name: "board_tx",
      alt: "Blue PCB with a row of eight silver ultrasonic transducers above eight TO-220 MOSFETs and rows of resistors",
      caption: "8-channel transmit board: eight 40 kHz transducers, each switched by its own MOSFET channel.",
      focus: "50% 40%",
    },
  },
  {
    id: "rx",
    kicker: "Ultrasonic array · receive",
    title: "Receive front-end board",
    text: "One 40 kHz receiver with TL072 conditioning, envelope detection and on-board regulation, kept on its own board, away from the switching transmit channels.",
    chips: ["TL072", "Envelope detector", "Split from TX"],
    photo: {
      name: "board_rx",
      alt: "Small blue PCB with one ultrasonic receiver, an 8-pin IC socket, a regulator and a large electrolytic capacitor",
      caption: "Receive front-end board: one 40 kHz receiver, TL072 conditioning, envelope detection and on-board regulation.",
      focus: "55% 45%",
    },
  },
  {
    id: "wristband",
    kicker: "Wearable · paid research work",
    title: "StrokeBand · integrated wearable PCB",
    text: "A 46 × 36 mm four-layer design with 86 parts: ESP32-S3, MAX30101 PPG, AD8232 ECG front end, MPU-6050, OLED and microSD. USB-C charging uses an MCP73831 with a load-sharing power path.",
    note: "PCB layout and fabrication package completed. The image is a design render; sensor readings on the display are illustrative. Physical and clinical validation remain ahead.",
    chips: ["46 × 36 mm", "4-layer", "86 parts", "Netlist checked"],
    photo: {
      name: "pcb_strokeband",
      alt: "Design render of the integrated StrokeBand PCB, OLED and LiPo battery",
      caption: "StrokeBand integrated four-layer design render. Display values illustrate the planned interface; they are not measured patient data.",
    },
  },
  {
    id: "strokeband-m",
    kicker: "Wearable research · module carrier",
    title: "StrokeBand-M · modular sensor board",
    text: "An 80 × 65 mm two-layer carrier for plug-in ESP32-S3, PPG, ECG, IMU, OLED and microSD modules. A TP4056 charging module and a separate 3.3 V sensor regulator simplify assembly and bench work.",
    note: "Carrier layout, Gerbers, parts list, pin map and enclosure CAD prepared. This is the larger module-carrier revision, separate from the compact integrated board.",
    chips: ["80 × 65 mm", "2-layer", "Through-hole", "Module carrier"],
    photo: {
      name: "pcb_strokeband_m",
      alt: "Design render of the modular StrokeBand-M carrier with sensor modules and TP4056 charger",
      caption: "StrokeBand-M module-carrier design render. The displayed vital signs are illustrative, and physical hardware validation is still required.",
    },
  },
  {
    id: "gan-charger",
    kicker: "Power electronics · completed layout",
    title: "65 W GaN USB-C PD charger",
    text: "A 110 × 58 mm four-layer active-clamp flyback design using UCC28782 and LMG2610. The package includes a schematic, design calculations, switching simulation, 111 footprints, BOM, placement files and Gerbers. Primary-to-secondary copper spacing is enforced by a 6.4 mm design rule.",
    note: "Design and simulation only. The board has not been built or bench-tested; efficiency, thermal performance and isolation certification are unverified.",
    chips: ["65 W target", "USB-C PD / PPS", "4-layer", "DRC clean"],
    photo: {
      name: "pcb_gan_charger",
      alt: "3D layout render of the GaN USB-C charger with transformer, bulk capacitors and USB-C connector",
      caption: "GaN65W design render. The 65 W output is a design target; no prototype measurements are claimed.",
    },
  },
  {
    id: "lifepo4-concept",
    kicker: "Battery charging · concept study",
    title: "4S LiFePO4 charger concept",
    text: "A preliminary isolated flyback study for a 12–48 V DC input and a 14.6 V, 4 A constant-current/constant-voltage output. The work covers calculations, a conceptual connectivity map, a simulation deck and a bring-up plan.",
    note: "Concept documentation only. A complete native schematic, routed PCB and fabrication release are still needed. The 1500 V DC isolation value is a design target.",
    chips: ["58.4 W target", "4S LiFePO4", "CC / CV", "Concept"],
    photo: {
      name: "pcb_lifepo4_concept",
      alt: "Architecture diagram of the preliminary isolated 4S LiFePO4 charger study",
      caption: "LiFePO4 charger concept architecture. This diagram is a design study, not a released PCB or a measured charger.",
    },
  },
];
