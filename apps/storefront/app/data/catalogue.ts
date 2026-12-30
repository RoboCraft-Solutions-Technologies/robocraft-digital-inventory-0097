import type { Category, Product, ProductView, StoryChapter } from './types';

export const categories: Category[] = [
  { id: 'robotics-kits', name: 'Robotics kits', description: 'Complete builds from chassis to code.' },
  { id: 'electronics', name: 'Electronics', description: 'Boards, sensors, and guided circuit labs.' },
  { id: 'components', name: 'Components', description: 'Motors, servos, wheels, and modular parts.' },
];

function chapters(name: string): StoryChapter[] {
  return [
    {
      eyebrow: '01 / FORM',
      title: `Meet the ${name}.`,
      body: 'Every surface has a purpose. Clean geometry, honest materials, and a layout designed to be understood at a glance.',
    },
    {
      eyebrow: '02 / ENGINEERING',
      title: 'Built to be opened.',
      body: 'No glue, no secrets. Modular mounting points and clearly labelled ports make every iteration feel effortless.',
    },
    {
      eyebrow: '03 / IN MOTION',
      title: 'From idea to movement.',
      body: 'Power up, load your first sketch, and watch a handful of parts become something that responds to the world.',
    },
  ];
}

function views(name: string, details: [string, string, string]): ProductView[] {
  return [
    { label: '01 / FORM', title: name, detail: details[0] },
    { label: '02 / ENGINEERING', title: 'Built to be opened.', detail: details[1] },
    { label: '03 / IN MOTION', title: 'From idea to movement.', detail: details[2] },
  ];
}

export const products: Product[] = [
  {
    id: 'rc-x1',
    slug: 'robocraft-x1-explorer',
    name: 'RoboCraft Xumi Explorer',
    tagline: 'A rover you build from the ground up.',
    description:
      'The Xumi Explorer brings chassis, motor control, sensing, and open-source firmware into one coherent build. Designed to be assembled in an afternoon and reconfigured for months.',
    category: 'robotics-kits',
    startingPrice: 8499,
    views: views('Xumi Explorer', [
      'Anodised aluminium, 210 × 160 mm. Dual gear motors and a low centre of gravity.',
      'Labelled ports, universal 20 mm mounting grid, and open firmware from the first boot.',
      'Ultrasonic, line follow, and IMU sensing with 2.5 hours of untethered runtime.',
    ]),
    variants: [
      { id: 'x1-graphite', name: 'Graphite', colour: 'Graphite', swatch: '#2c2c2e', price: 8499, onHand: 18, reserved: 2 },
      { id: 'x1-sand', name: 'Sand', colour: 'Sand', swatch: '#d8c8ad', price: 8499, onHand: 12, reserved: 0 },
      { id: 'x1-pro', name: 'Graphite / Sensor Pro', colour: 'Graphite', swatch: '#0071e3', price: 10499, onHand: 4, reserved: 1 },
    ],
    chapters: chapters('Xumi Explorer'),
    specs: [
      { label: 'Controller', value: 'ATmega328P, USB-C' },
      { label: 'Drive', value: 'Dual DC gear motors' },
      { label: 'Chassis', value: 'Anodised aluminium, 210 × 160 mm' },
      { label: 'Sensors', value: 'Ultrasonic, line follow, IMU' },
      { label: 'Battery', value: '7.4 V Li-ion pack, 2.5 hr runtime' },
      { label: 'Build time', value: 'Approximately 3 hours' },
    ],
    inTheBox: ['Xumi aluminium chassis kit', 'Core controller board', '2 × DC gear motors', 'Sensor suite', 'Rechargeable battery pack', 'Illustrated build guide'],
    featured: true,
  },
  {
    id: 'cl-01',
    slug: 'circuit-lab-starter',
    name: 'Circuit Lab Starter',
    tagline: 'Twenty-four experiments, one tidy tray.',
    description:
      'Learn the fundamentals by building them. The Circuit Lab Starter organises sensors, LEDs, resistors, and jumper leads so your first breadboard session starts with curiosity, not clutter.',
    category: 'electronics',
    startingPrice: 2799,
    views: views('Circuit Lab', [
      '85+ curated parts arranged in a labelled compartment tray. Nothing to hunt for.',
      'Solder-free breadboard power module with regulated USB-C 5 V output.',
      '24 guided circuits, from your first LED to reading analogue sensors.',
    ]),
    variants: [
      { id: 'cl-standard', name: 'Edition 01', colour: 'Slate', swatch: '#29464a', price: 2799, onHand: 5, reserved: 1 },
      { id: 'cl-plus', name: 'Edition 01 / Plus', colour: 'Blue', swatch: '#0071e3', price: 3499, onHand: 11, reserved: 0 },
    ],
    chapters: chapters('Circuit Lab'),
    specs: [
      { label: 'Experiments', value: '24 guided circuits' },
      { label: 'Power', value: 'USB-C 5 V regulated' },
      { label: 'Components', value: '85+ curated parts' },
      { label: 'Soldering', value: 'Not required' },
      { label: 'Storage', value: 'Labelled compartment tray' },
      { label: 'Guide', value: 'Printed and digital' },
    ],
    inTheBox: ['Breadboard and power module', 'Resistors, LEDs, capacitors', 'Button and potentiometer set', 'Sensor pack', 'Jumper leads', '24 experiment cards'],
    featured: true,
  },
  {
    id: 'ser-4',
    slug: 'servo-motion-pack',
    name: 'Servo Motion Pack',
    tagline: 'Precision movement for every build.',
    description:
      'Four metal-geared micro servos with matching horns, brackets, and mounting hardware. Built for grippers, steering linkages, and articulated arms that hold their position.',
    category: 'components',
    startingPrice: 1299,
    views: views('Servo Motion', [
      'Four metal-geared micro servos with 9.4 kg·cm of holding torque at 4.8 V.',
      'Standard 3-pin PWM connectors, single, double, and cross horns, mounting brackets.',
      '180° programmable travel for steering linkages, grippers, and articulated arms.',
    ]),
    variants: [
      { id: 'ser-4-pack', name: '4-piece set', colour: 'Sand', swatch: '#d4c3a3', price: 1299, onHand: 12, reserved: 0 },
      { id: 'ser-8-pack', name: '8-piece set', colour: 'Graphite', swatch: '#2c2c2e', price: 2399, onHand: 3, reserved: 0 },
    ],
    chapters: chapters('Servo Motion Pack'),
    specs: [
      { label: 'Torque', value: '9.4 kg·cm at 4.8 V' },
      { label: 'Gears', value: 'Metal' },
      { label: 'Rotation', value: '180° programmable' },
      { label: 'Connector', value: 'Standard 3-pin PWM' },
      { label: 'Horns', value: 'Single, double, cross' },
      { label: 'Quantity', value: '4 servos per set' },
    ],
    inTheBox: ['4 × metal-gear servos', '12 servo horns', 'Mounting brackets and screws', 'Extension cables'],
    featured: true,
  },
  {
    id: 'sen-8',
    slug: 'sensor-field-kit',
    name: 'Sensor Field Kit',
    tagline: 'Give your robot senses.',
    description:
      'Distance, line, motion, and environmental sensing with pre-wired leads and a quick-reference card. Add perception to any RoboCraft chassis without hunting for matching connectors.',
    category: 'electronics',
    startingPrice: 2199,
    views: views('Sensor Field', [
      'Eight calibrated modules: ultrasonic, line, motion, temperature, and humidity.',
      'Pre-wired, colour-coded leads with I²C, UART, and analogue interfaces.',
      '3.3 V / 5 V tolerant and ready for Xumi Explorer or Core Board V2.',
    ]),
    variants: [
      { id: 'sen-standard', name: 'Standard', colour: 'Teal', swatch: '#29464a', price: 2199, onHand: 3, reserved: 0 },
      { id: 'sen-pro', name: 'Pro / With IMU', colour: 'Blue', swatch: '#0071e3', price: 2899, onHand: 9, reserved: 1 },
    ],
    chapters: chapters('Sensor Field Kit'),
    specs: [
      { label: 'Sensors', value: '8 calibrated modules' },
      { label: 'Interface', value: 'I²C, UART, analogue' },
      { label: 'Voltage', value: '3.3 V / 5 V tolerant' },
      { label: 'Leads', value: 'Pre-wired, colour coded' },
      { label: 'Guide', value: 'Quick-reference card' },
      { label: 'Compatibility', value: 'Xumi Explorer and Core Board' },
    ],
    inTheBox: ['Ultrasonic range finder', 'Line follower array', 'PIR motion sensor', 'Temperature and humidity sensor', '8 pre-wired leads', 'Quick-reference card'],
  },
  {
    id: 'ch-01',
    slug: 'chassis-builder-set',
    name: 'Chassis Builder Set',
    tagline: 'The foundation for whatever comes next.',
    description:
      'Anodised aluminium plates, standoffs, and 70 mm wheels in a single modular kit. Prototype a rover, a gripper carrier, or a test bed and adjust the geometry as your idea evolves.',
    category: 'components',
    startingPrice: 1799,
    views: views('Chassis Builder', [
      'Four 3 mm anodised aluminium plates and rubber-treaded 70 mm wheels.',
      'Universal 20 mm grid with 42 M3 stainless fasteners and a hex key included.',
      'Rearrange plates and standoffs in minutes as your geometry evolves.',
    ]),
    variants: [
      { id: 'ch-standard', name: 'Standard', colour: 'Silver', swatch: '#d8dade', price: 1799, onHand: 9, reserved: 1 },
      { id: 'ch-wide', name: 'Wide track', colour: 'Graphite', swatch: '#2c2c2e', price: 2199, onHand: 6, reserved: 0 },
    ],
    chapters: chapters('Chassis Builder Set'),
    specs: [
      { label: 'Material', value: 'Anodised aluminium, 3 mm' },
      { label: 'Wheel diameter', value: '70 mm, rubber tread' },
      { label: 'Fasteners', value: '42 M3 stainless pieces' },
      { label: 'Mounting', value: 'Universal 20 mm grid' },
      { label: 'Plate count', value: '4 plates' },
      { label: 'Tools', value: 'Hex key included' },
    ],
    inTheBox: ['4 aluminium plates', '4 wheels with hubs', 'Standoff and spacer set', '42 M3 fasteners', 'Hex key'],
  },
  {
    id: 'cb-v2',
    slug: 'core-board-v2',
    name: 'Core Board V2',
    tagline: 'One board. Every connection.',
    description:
      'A compact robotics controller with dual motor drivers, a six-axis IMU, and wireless telemetry built in. Plug in sensors and motors directly — no shield stacking required.',
    category: 'electronics',
    startingPrice: 1899,
    views: views('Core Board V2', [
      'ARM Cortex-M4 at 168 MHz with 12 GPIO and USB-C in a single compact board.',
      'Two 1.5 A continuous motor drivers and a six-axis IMU built in — no shield stacking.',
      '2.4 GHz telemetry and 6–12 V input for untethered testing and tuning.',
    ]),
    variants: [
      { id: 'cb-standard', name: 'Board only', colour: 'Green', swatch: '#1c483a', price: 1899, onHand: 0, reserved: 0 },
      { id: 'cb-kit', name: 'Board + telemetry', colour: 'Blue', swatch: '#0071e3', price: 2499, onHand: 7, reserved: 1 },
    ],
    chapters: chapters('Core Board V2'),
    specs: [
      { label: 'MCU', value: 'ARM Cortex-M4, 168 MHz' },
      { label: 'Motor drivers', value: '2 × 1.5 A continuous' },
      { label: 'IMU', value: '6-axis accelerometer + gyro' },
      { label: 'Wireless', value: '2.4 GHz telemetry' },
      { label: 'Ports', value: '12 GPIO, 4 I²C, USB-C' },
      { label: 'Power', value: '6–12 V input' },
    ],
    inTheBox: ['Core Board V2', 'USB-C cable', '4 motor terminal blocks', 'Quick-start sheet'],
  },
];

export const faqs = [
  {
    question: 'Do I need prior robotics experience?',
    answer: 'No. Every kit includes an illustrated build guide and starts from the first connection. Circuit Lab Starter is our recommended starting point if you are completely new.',
  },
  {
    question: 'What does the stock label mean?',
    answer: 'Availability is calculated as on-hand stock minus reserved units. Exact counts appear only when five or fewer units remain; otherwise you will simply see “In stock”.',
  },
  {
    question: 'Can I expand my kit later?',
    answer: 'Yes. All RoboCraft kits share a 20 mm mounting grid and standard 3-pin PWM connectors, so servos, sensors, and chassis plates mix across the range.',
  },
  {
    question: 'How does delivery work?',
    answer: 'Standard delivery takes 4–6 business days and express delivery takes 1–2 business days. This site uses mock checkout, so no payment is taken and no goods ship.',
  },
  {
    question: 'What is your return policy?',
    answer: 'Unopened kits can be returned within 14 days of delivery. Because this is a demonstration storefront, returns are described for illustrative purposes only.',
  },
];
