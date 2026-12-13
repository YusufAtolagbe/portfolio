// Starter content from your brief. The admin dashboard has a "Load my starter content" button
// that copies all of this into your database so you can edit it. Images live in /public/starter.
import type { D } from "./types";

const img = (file: string, alt: string, caption?: string) => ({ url: `/starter/${file}`, alt, ...(caption ? { caption } : {}) });

export const STARTER_SETTINGS: D = {
  name: "Yusuf Atolagbe",
  title: "Embedded Systems Engineer",
  tagline: "I design circuits, lay out PCBs and write firmware that turns sensors and microcontrollers into reliable, working products.",
  portrait: img("portrait.jpg", "Portrait of Yusuf Atolagbe in a red plaid shirt, smiling"),
  about_text:
    "I'm Yusuf, an Electronic and Computer Engineering student at Lagos State University. I like building things that sit between hardware and software: designing the circuit, laying out the PCB, then writing the C and C++ firmware that brings the board to life. My solar panel monitor, SolarIQ, won the Nexus 3.0 Hackathon, and I have since designed my own sensor and game boards from scratch. Outside the lab, I'm Vice President of Space Clubs LASU, where I lead space projects and communities, including World Space Week 2026. A visit to Proforce Defence Systems made up my mind: I want to build my career in the aerospace industry.",
  highlights: [
    "Winner, Nexus 3.0 Hackathon",
    "Vice President, Space Clubs LASU",
    "World Space Week 2026: 6 events in 7 days, 160 attendances",
    "Led an 8 week research cohort of 36 participants",
  ],
  email: "yusufatolagbe299@gmail.com",
  phone: "09119269843",
  whatsapp: "09119269843",
  linkedin: "https://www.linkedin.com/in/yusuf-atolagbe-a24947328/",
  github: "https://github.com/YusufAtolagbe",
  cv_url: "",
};

export const STARTER_ITEMS: Record<string, D[]> = {
  skills: [
    { name: "Programming", skills: ["C", "C++", "AVR Assembly", "Python", "MicroPython"] },
    { name: "Hardware", skills: ["ESP32", "ATmega328P", "Arduino", "Raspberry Pi Pico W"] },
    { name: "Firmware", skills: ["FreeRTOS", "ESP-IDF", "Timers and interrupts", "I2C", "SPI", "UART", "ADC", "PWM"] },
    { name: "Sensors", skills: ["IMU (MPU6050)", "INA226", "BH1750", "DHT11", "PIR", "Temperature, humidity, pressure and gas sensors"] },
    { name: "PCB and simulation", skills: ["KiCad", "CircuitMaker", "EasyEDA", "Proteus", "Wokwi", "TinkerCAD", "SMT layout (0805 passives, SOIC, QFP)"] },
    { name: "Other", skills: ["Hardware troubleshooting", "Computer repair", "Leadership", "Teamwork", "Communication"] },
  ],

  projects: [
    {
      slug: "solariq",
      name: "SolarIQ",
      label: "Winner, Nexus 3.0 Hackathon",
      short_description: "A solar panel efficiency monitor that streams live data and tells you when the panel needs cleaning.",
      how_it_works:
        "An ESP32 reads voltage and power with an INA226 and the light level with a BH1750. It streams the readings over WiFi to a live web dashboard and alerts the user when efficiency drops, for example when dust means the panel needs cleaning.",
      tools: ["ESP32", "INA226", "BH1750", "WiFi", "Live web dashboard"],
      images: [
        img("solariq-panel.jpg", "SolarIQ solar panel lying beside its white enclosure on the ground", "The solar panel beside the enclosure"),
        img("solariq-electronics.jpg", "Inside the SolarIQ enclosure: an ESP32 and sensor modules wired on a perfboard", "Electronics inside the enclosure"),
        img("solariq-enclosure.jpg", "The closed SolarIQ enclosure with a window for the light sensor", "The closed enclosure with its sensor window"),
      ],
      video: "",
      github: "https://github.com/YusufAtolagbe/SolarIQ",
    },
    {
      slug: "sensi",
      name: "SENSI",
      label: "",
      short_description: "An all in one sensor breakout PCB for temperature, humidity, pressure, light and gas.",
      how_it_works:
        "One small board senses temperature, humidity, atmospheric pressure, ambient light and gas. It connects to a microcontroller through an I2C header, with the board pins labelled VIN, 3.3V, SCL, SDA, INT and GND.",
      tools: ["Custom SMT PCB design", "KiCad", "I2C"],
      images: [
        img("sensi-3d.jpg", "3D render of the green SENSI sensor board with labelled pins", "3D render of the board"),
        img("sensi-layout.jpg", "PCB layout of the SENSI board in red and blue copper layers", "PCB layout"),
      ],
      video: "",
      github: "https://github.com/YusufAtolagbe/SENSI",
    },
    {
      slug: "mpu6050-micropython-library",
      name: "MicroPython MPU6050 Library",
      label: "",
      short_description: "A MicroPython library for the MPU6050 motion sensor, ready for Raspberry Pi Pico, ESP32 and more.",
      how_it_works:
        "It runs on a Raspberry Pi, an ESP32 or any other board that supports MicroPython, and talks to the MPU6050 IMU over I2C.",
      tools: ["MicroPython", "MPU6050", "I2C"],
      images: [],
      video: "",
      github: "https://github.com/YusufAtolagbe/Mpu-6050-Micropython-Library",
    },
    {
      slug: "multitasking-kernel",
      name: "Multitasking Kernel",
      label: "",
      short_description: "A timer interrupt driven multitasking kernel that runs up to 8 tasks on an Arduino Uno.",
      how_it_works:
        "It schedules up to 8 tasks on a 1 ms tick, in run all or round robin mode. It manages a serial terminal, LEDs, a joystick, switches, a buzzer, and temperature, light and potentiometer inputs.",
      tools: ["Arduino Uno", "C and C++", "Timer interrupts"],
      images: [img("kernel-breadboard.jpg", "Breadboard test setup with an Arduino Uno, wires and sensors next to a laptop", "Breadboard test setup")],
      video: "",
      github: "https://github.com/YusufAtolagbe/Simple-Multitasking-Kernel",
    },
    {
      slug: "simonduino",
      name: "Simonduino",
      label: "",
      short_description: "A custom SMT PCB that plays the Simon colour match memory game on an ATmega328P.",
      how_it_works:
        "The board is laid out like an Arduino Nano, so it works in the Arduino IDE. It has USB to serial programming, battery power, and an amplifier and speaker for sound.",
      tools: ["ATmega328P", "SMT PCB design", "Arduino IDE"],
      images: [img("simonduino-schematic.jpg", "Schematic drawing of the Simonduino colour match game circuit", "Schematic")],
      video: "",
      github: "https://github.com/YusufAtolagbe/Simunduino",
    },
    {
      slug: "smartguard",
      name: "SmartGuard",
      label: "",
      short_description: "A home intrusion detection system that sends instant Telegram alerts when it senses motion.",
      how_it_works:
        "A PIR sensor detects motion and the device sends an instant Telegram alert to the homeowner.",
      tools: ["ESP32", "PIR sensor", "Telegram"],
      images: [],
      video: "",
      github: "https://github.com/YusufAtolagbe/SmartGuard",
    },
  ],

  experience: [
    {
      role: "Vice President",
      organization: "Space Clubs Lagos State University",
      dates: "08/2026 to present",
      bullets: [
        "Co-lead the executive team, driving the planning and delivery of club projects, events and operations.",
        "Chaired World Space Week 2026, leading an 11 person committee to deliver 6 events in 7 days for 160 participants, including a hackathon, poster contest, webinars and a panel session.",
      ],
      logo: null,
      photos: [],
    },
    {
      role: "Project Lead",
      organization: "Space Clubs Lagos State University",
      dates: "07/2025 to 07/2026",
      bullets: [
        "Planned and managed all club projects.",
        "Facilitated a hardware workshop on embedded systems for over 20 students.",
        "Led outreaches to secondary schools in Epe, Lagos.",
      ],
      logo: null,
      photos: [],
    },
    {
      role: "Research and Development Lead",
      organization: "Network of Engineering Excellence (NEX)",
      dates: "2026",
      bullets: [
        "Led an 8 week research and innovation cohort of 36 participants.",
        "Mentored over 6 teams building solutions for LASU Epe students.",
      ],
      logo: null,
      photos: [],
    },
    {
      role: "Computer Technician Intern",
      organization: "Multiset Technologies Limited",
      dates: "09/2023 to 12/2023",
      bullets: [
        "Repaired and maintained desktops and laptops.",
        "Diagnosed hardware and software faults for clients.",
      ],
      logo: null,
      photos: [],
    },
  ],

  initiatives: [
    {
      title: "Chairman, World Space Week 2026",
      role: "Chairman",
      date: "4 to 10 October 2026",
      description:
        "Theme: Rocket Revolution. Six virtual events in 7 days with 160 attendances and 9 speakers, panelists and judges. It included a technical poster contest and the Orbithon hackathon, and a partnership with RARSGRAM Ltd that gave students access to satellite data. ₦40,000 in prizes was awarded.",
      tags: ["Rocket Revolution", "Space Clubs LASU"],
      featured: false,
      photos: [],
    },
    {
      title: "Secondary school outreaches",
      role: "Lead",
      date: "",
      description:
        "Led numerous space outreaches to secondary schools in Epe, Lagos, explaining space science, history, technology and industry to students.",
      tags: ["Outreach", "Space science"],
      featured: false,
      photos: [],
    },
    {
      title: "World Space Week 2025",
      role: "Committee member",
      date: "2025",
      description: "Committee member, and organizer of the Astrovate virtual hackathon with the theme Shape the Habitat: Innovations for Living in Space.",
      tags: ["Astrovate", "Hackathon"],
      featured: false,
      photos: [],
    },
    {
      title: "CosmoPi Workshop",
      role: "Facilitator",
      date: "",
      description: "Taught embedded systems with the Raspberry Pi Pico W and sensors, plus Wokwi and Python.",
      tags: ["Raspberry Pi Pico W", "Wokwi", "Python"],
      featured: false,
      photos: [],
    },
    {
      title: "Under the Epe Sky",
      role: "Volunteer",
      date: "",
      description:
        "The first stargazing event at LASU, organized by Space Bar Africa and Space Clubs LASU. I received volunteer recognition.",
      tags: ["Stargazing", "Space Bar Africa"],
      featured: false,
      photos: [],
    },
    {
      title: "Industrial visit to Proforce Defence Systems",
      role: "Visitor",
      date: "16 November 2026",
      description:
        "On 16 November 2026, I visited Proforce Defence Systems on an industrial visit. It was an exciting session and it motivated me to work in the aerospace industry. I was impressed by both the Air Systems and Galaxies departments.",
      tags: ["Proforce Air Systems", "Proforce Galaxies", "Aerospace"],
      featured: true,
      photos: [
        img("proforce-hall.jpg", "A group of students listening to a talk in a production hall at Proforce Defence Systems", "A talk in the production hall"),
        img("proforce-group.jpg", "Group photo of visitors and staff with drone systems on display", "Group photo with drone systems on display"),
        img("proforce-demo.jpg", "Visitors in a briefing room watching a flight control software demo on a screen", "A briefing with a flight control software demo"),
      ],
    },
  ],

  certifications: [
    { title: "Winner, Nexus 3.0 Hackathon (SolarIQ)", issuer: "Nexus 3.0 Hackathon", year: "", description: "", image: null },
    { title: "Project Lead", issuer: "Space Clubs LASU", year: "", description: "", image: null },
    { title: "Chairman, World Space Week 2026 Committee", issuer: "", year: "2026", description: "", image: null },
    { title: "Committee Member, World Space Week 2025", issuer: "", year: "2025", description: "", image: null },
    { title: "Volunteer Recognition", issuer: "Under the Epe Sky", year: "", description: "", image: null },
    { title: "Cohort Lead", issuer: "Network of Engineering Excellence", year: "2026", description: "", image: null },
    { title: "Crash Course Electronics and PCB Design", issuer: "Udemy", year: "", description: "", image: null },
    { title: "Crash Course Arduino and Microcontroller Development", issuer: "Udemy", year: "", description: "", image: null },
    { title: "Python 100 Days of Code", issuer: "Udemy", year: "", description: "", image: null },
  ],

  education: [
    {
      school: "Lagos State University (LASU)",
      degree: "BSc Electronic and Computer Engineering",
      dates: "2023 to 2028 (expected)",
      status: "In progress",
      courses: [],
      images: [],
    },
  ],
};
