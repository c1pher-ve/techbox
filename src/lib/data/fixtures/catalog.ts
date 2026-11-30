import { Product, ProjectKit, Category, Brand } from "../types";

/**
 * Development Catalog Fixtures
 * PARTSLY Frontend Test & Prototyping Dataset
 * (Isolated development fixtures â€” not connected to live database)
 */

export const CATEGORIES: Category[] = [];

export const BRANDS: Brand[] = [];

export const FIXTURE_PRODUCTS: Product[] = [];

export const FIXTURE_PROJECT_KITS: ProjectKit[] = [
  {
    id: "kit-smart-agri",
    title: "Smart Agriculture & Automated Irrigation IoT System",
    slug: "smart-agriculture-irrigation-iot-system",
    category: "IoT & Embedded",
    difficulty: "Intermediate",
    buildTime: "2-3 Days",
    price: 1999,
    mrp: 2899,
    description: "Complete hardware, firmware, and cloud telemetry kit. Automatically measures soil moisture, ambient humidity & temperature, and controls a 5V/12V irrigation pump with real-time phone alerts.",
    includes: [
      "ESP32 DevKit V1 30-Pin Microcontroller",
      "Capacitive Corrosion-Resistant Soil Moisture Sensor v1.2",
      "DHT11 Calibrated Temperature & Humidity Sensor",
      "0.96 inch I2C OLED Display (128x64)",
      "2-Channel 5V Optocoupled Relay Module",
      "5V DC Submersible Water Pump + 1m Silicone Hose",
      "MB-102 830-Point Solderless Breadboard",
      "40x Male-to-Female + 20x Male-to-Male DuPont Jumpers",
      "Complete Arduino/PlatformIO Source Code (Blynk & MQTT Ready)",
      "High-Resolution PDF Circuit Schematic & Wiring Diagram",
      "Step-by-Step 24-Page Project Assembly & Testing Guide"
    ],
    optionalAddons: [
      { name: "Custom Manufactured Dual-Layer PCB", price: 349, description: "Compact pre-routed circuit board replacing messy breadboard wiring" },
      { name: "3D-Printed Weatherproof Sensor & Controller Enclosure", price: 499, description: "Custom matte-black PLA case with mounting brackets" },
      { name: "Complete College Project Report + Viva PPT Deck", price: 699, description: "Fully formatted IEEE report with flowcharts, circuit block diagrams, and viva-voce prep pack" },
      { name: "Fully Assembled & Bench-Tested Working Prototype", price: 999, description: "Our engineering lab solders, flashes firmware, and QA tests the complete build before campus delivery" }
    ],
    images: [
      "/banners/banner-kits.jpg",
      "/products/esp32-devkit.jpg"
    ],
    rating: 4.9,
    reviewsCount: 88
  },
  {
    id: "kit-obstacle-rover",
    title: "Autonomous Obstacle-Avoiding & Bluetooth Dual-Mode Rover",
    slug: "autonomous-obstacle-avoiding-bluetooth-rover",
    category: "Robotics & Automation",
    difficulty: "Beginner",
    buildTime: "1-2 Days",
    price: 1799,
    mrp: 2499,
    description: "2WD/4WD robotic vehicle that navigates unknown environments autonomously using ultrasonic sonar mapping, switchable to smartphone Bluetooth control via Android app.",
    includes: [
      "Arduino UNO R3 ATmega328P Board + USB Cable",
      "L298N Heavy Duty Dual H-Bridge Motor Driver Module",
      "HC-SR04 Ultrasonic Sonar Distance Sensor Module",
      "SG90 Micro Servo 9g with Pan-Tilt Sonar Bracket",
      "HC-05 Bluetooth Serial Transceiver Module",
      "Transparent Acrylic Dual-Motor Robotic Chassis Kit with Wheels & Castor",
      "2x High-Torque BO Gear Motors with Rubber Grip Tires",
      "Dual 18650 Battery Holder with On/Off Switch",
      "Full Source Code with Ultrasonic Scanning Algorithms",
      "Interactive Step-by-Step Assembly Guide & Pin Mapping"
    ],
    optionalAddons: [
      { name: "Heavy Duty 3D-Printed Bumper & Sensor Mount", price: 299, description: "Reinforced chassis bumper to protect ultrasonic sensor during collisions" },
      { name: "Custom PCB Shield for Arduino UNO", price: 320, description: "Stackable shield with direct plug-and-play motor and sensor headers" },
      { name: "College Presentation PPT + Viva Q&A Guide", price: 499, description: "Professional 20-slide technical presentation deck + circuit breakdown" }
    ],
    images: [
      "/banners/banner-deals.jpg",
      "/products/arduino-uno.jpg"
    ],
    rating: 4.8,
    reviewsCount: 114
  },
  {
    id: "kit-health-telemetry",
    title: "IoT Real-Time Patient Vitals & Remote Health Telemetry Gateway",
    slug: "iot-patient-vitals-health-telemetry-gateway",
    category: "Biomedical & IoT",
    difficulty: "Advanced",
    buildTime: "3-4 Days",
    price: 2499,
    mrp: 3599,
    description: "Hospital ward telemetry monitor that continuously streams SpO2 blood oxygen, heart rate pulse, and body temperature to a cloud dashboard with emergency buzzer alerts.",
    includes: [
      "ESP32-WROOM-32 Dev Board",
      "MAX30102 High-Sensitivity Pulse Oximeter & Heart-Rate Sensor",
      "MLX90614 Contactless Infrared Body Temperature Sensor",
      "0.96 inch Blue I2C OLED Display",
      "Piezo Buzzer & Red Alert Strobe LED Module",
      "MB-102 Breadboard + 40-Piece Precision Wires",
      "Cloud Dashboard Setup Guide (ThingSpeak / Adafruit IO)",
      "Validated Signal Processing Algorithms & Moving Average Filters"
    ],
    optionalAddons: [
      { name: "Custom Medical-Style 3D-Printed Finger Clip", price: 350, description: "Ergonomic enclosure for MAX30102 sensor" },
      { name: "Complete Capstone Report & Architecture Poster", price: 799, description: "Standard university final-year capstone documentation" },
      { name: "Pre-Tested Working Prototype Build", price: 1100, description: "Pre-assembled and calibrated in clean lab environment" }
    ],
    images: [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 4.9,
    reviewsCount: 62
  },
  {
    id: "kit-smart-bin",
    title: "AI & Ultrasonic Smart Campus Waste Classification Bin",
    slug: "ai-ultrasonic-smart-campus-waste-bin",
    category: "AI/ML & Embedded",
    difficulty: "Intermediate",
    buildTime: "2 Days",
    price: 2199,
    mrp: 3100,
    description: "Contactless automatic trash bin with servo-driven dual-compartment lid, ultrasonic fill-level detection, and campus waste telemetry notification system.",
    includes: [
      "Arduino UNO R3 + Sensor Shield v5.0",
      "2x HC-SR04 Ultrasonic Sensors (Lid Proximity + Bin Level)",
      "2x MG996R Metal Gear High-Torque Servos",
      "Inductive Proximity Sensor for Metal Can Detection",
      "Active 5V Alarm Buzzer",
      "Acrylic Mechanism Linkage Arm Set",
      "Complete Firmware & Schematics"
    ],
    optionalAddons: [
      { name: "3D-Printed Dual Lid Flap Mechanism", price: 449, description: "Custom mechanical flaps designed for standard 10L lab bins" },
      { name: "Project Report + PPT Deck", price: 599, description: "Comprehensive mini-project documentation" }
    ],
    images: [
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 4.7,
    reviewsCount: 45
  }
];


// Backward compatibility aliases during transition
export const PRODUCTS = FIXTURE_PRODUCTS;
export const PROJECT_KITS = FIXTURE_PROJECT_KITS;
