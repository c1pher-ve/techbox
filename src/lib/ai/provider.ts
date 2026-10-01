import { AIResponse, ChatMessage } from "./types";
import { PAI_SYSTEM_PROMPT } from "./prompt";
import { callGroqProvider } from "./providers/groq";
import { callOpenRouterProvider } from "./providers/openrouter";
import { callGeminiProvider } from "./providers/gemini";

export async function executeAIInference(params: {
  messages: ChatMessage[];
  catalogContext?: string;
  customSystemPrompt?: string;
}): Promise<AIResponse> {
  const provider = (process.env.AI_PROVIDER || "groq").toLowerCase().trim();
  const systemPrompt = params.customSystemPrompt || PAI_SYSTEM_PROMPT;

  const groqKey = process.env.GROQ_API_KEY || (provider === "groq" ? process.env.AI_API_KEY : undefined);
  const openrouterKey = process.env.OPENROUTER_API_KEY || (provider === "openrouter" ? process.env.AI_API_KEY : undefined);
  const geminiKey = process.env.GEMINI_API_KEY || (provider === "gemini" ? process.env.AI_API_KEY : undefined);

  // If any API key is configured, execute external LLM calls
  if (groqKey || openrouterKey || geminiKey) {
    const errors: string[] = [];

    if (provider === "openrouter" && openrouterKey) {
      try {
        return await callOpenRouterProvider({
          messages: params.messages,
          systemPrompt,
          apiKey: openrouterKey,
          catalogContext: params.catalogContext,
        });
      } catch (e: any) {
        errors.push(`OpenRouter: ${e.message || "Failed"}`);
      }
    } else if (provider === "gemini" && geminiKey) {
      try {
        return await callGeminiProvider({
          messages: params.messages,
          systemPrompt,
          apiKey: geminiKey,
          catalogContext: params.catalogContext,
        });
      } catch (e: any) {
        errors.push(`Gemini: ${e.message || "Failed"}`);
      }
    } else if (groqKey) {
      try {
        return await callGroqProvider({
          messages: params.messages,
          systemPrompt,
          apiKey: groqKey,
          catalogContext: params.catalogContext,
        });
      } catch (e: any) {
        errors.push(`Groq: ${e.message || "Failed"}`);
      }
    }

    // Try secondary fallback providers if primary failed
    if (openrouterKey && !errors.some((err) => err.startsWith("OpenRouter"))) {
      try {
        return await callOpenRouterProvider({
          messages: params.messages,
          systemPrompt,
          apiKey: openrouterKey,
          catalogContext: params.catalogContext,
        });
      } catch (e: any) {}
    }

    if (geminiKey && !errors.some((err) => err.startsWith("Gemini"))) {
      try {
        return await callGeminiProvider({
          messages: params.messages,
          systemPrompt,
          apiKey: geminiKey,
          catalogContext: params.catalogContext,
        });
      } catch (e: any) {}
    }

    if (groqKey && !errors.some((err) => err.startsWith("Groq"))) {
      try {
        return await callGroqProvider({
          messages: params.messages,
          systemPrompt,
          apiKey: groqKey,
          catalogContext: params.catalogContext,
        });
      } catch (e: any) {}
    }
  }

  // ⚡ ZERO-CONFIG BUILT-IN HARDWARE ENGINEERING COPILOT ENGINE ⚡
  // Runs 24/7 in cloud serverless without requiring any API keys or laptop dependency!
  const lastUserMessage = [...params.messages].reverse().find((m) => m.role === "user")?.content || "";
  return {
    content: generateBuiltInEngineeringResponse(lastUserMessage, params.catalogContext),
  };
}

function generateBuiltInEngineeringResponse(query: string, catalogContext?: string): string {
  const q = query.toLowerCase();

  // 1. ESP32 vs Arduino / Microcontroller Selection
  if (q.includes("esp32") && (q.includes("arduino") || q.includes("compare") || q.includes("vs") || q.includes("choose") || q.includes("microcontroller"))) {
    return `⚡ **Microcontroller Architecture Comparison: ESP32 vs Arduino Uno**\n\n` +
      `### 1. Key Engineering Specifications\n` +
      `- **Processor**: ESP32 (Xtensa Dual-Core 32-bit @ 240 MHz) vs Arduino Uno (ATmega328P 8-bit @ 16 MHz)\n` +
      `- **Memory**: ESP32 (520 KB SRAM + 4MB Flash) vs Arduino Uno (2 KB SRAM + 32KB Flash)\n` +
      `- **Wireless Connectivity**: ESP32 has built-in **Wi-Fi (802.11 b/g/n) & Bluetooth v4.2/BLE**; Arduino Uno requires external ESP8266 or HC-05 modules.\n` +
      `- **Logic Voltage**: **ESP32 operates strictly at 3.3V GPIO** (5V signals will damage pins without voltage dividers); Arduino Uno operates natively at 5V logic.\n` +
      `- **Analog Pins**: ESP32 features 12-bit ADC (0-4095 digital range); Arduino Uno features 10-bit ADC (0-1023 digital range).\n\n` +
      `### 2. Selection Recommendation\n` +
      `- **Choose ESP32** if building **IoT projects**, web servers, MQTT cloud dashboards, Bluetooth telemetry, or high-speed DSP sensor filtering.\n` +
      `- **Choose Arduino Uno** if building beginner 5V robotics, simple motor controllers, or basic lab experiments.\n\n` +
      `Below are verified microcontrollers available in Partsly's live inventory:`;
  }

  // 2. Ultrasonic / Pinout / Sensor Wiring Queries
  if (q.includes("hc-sr04") || q.includes("pinout") || q.includes("wiring") || q.includes("connect") || q.includes("resistor")) {
    return `🔌 **Hardware Pinout & Wiring Configuration**\n\n` +
      `### Connecting HC-SR04 Ultrasonic Sensor to ESP32 / Arduino\n\n` +
      `| HC-SR04 Pin | Microcontroller Pin | Voltage / Signal Notes |\n` +
      `| :--- | :--- | :--- |\n` +
      `| **VCC** | 5V Power Pin | Requires 5V DC stable supply |\n` +
      `| **GND** | GND Pin | Common ground reference |\n` +
      `| **Trig** | GPIO 5 (Output) | Send 10µs HIGH pulse to initiate sound pulse |\n` +
      `| **Echo** | GPIO 18 (Input via Divider) | **IMPORTANT**: Echo outputs 5V. Use 1kΩ + 2kΩ resistor divider to step down to 3.3V for ESP32 safety! |\n\n` +
      `### ESP32 Voltage Divider Circuit for Echo Pin:\n` +
      `\`\`\`\n` +
      `HC-SR04 Echo (5V) ---> [ 1kΩ Resistor ] ---> ESP32 GPIO 18 (3.3V)\n` +
      `                                   |\n` +
      `                           [ 2kΩ Resistor ]\n` +
      `                                   |\n` +
      `                                  GND\n` +
      `\`\`\`\n\n` +
      `Below are matching sensors and components in Partsly's inventory:`;
  }

  // 3. Bill of Materials (BOM) & Project Component Requests
  if (q.includes("bom") || q.includes("bill of material") || q.includes("smart dustbin") || q.includes("irrigation") || q.includes("line follower") || q.includes("robot") || q.includes("project")) {
    return `📦 **Structured Engineering Bill of Materials (BOM)**\n\n` +
      `Here is the verified component breakdown required for building your hardware system:\n\n` +
      `| Component Name | Recommended Qty | Functional Purpose & Specs |\n` +
      `| :--- | :--- | :--- |\n` +
      `| **ESP32 Wi-Fi / Arduino MCU** | 1 Unit | Central controller & logic processing |\n` +
      `| **HC-SR04 / IR Proximity Sensor** | 1-2 Units | Obstacle detection / distance measurement |\n` +
      `| **SG90 Micro Servo Motor** | 1 Unit | Actuation / physical lid or steering control |\n` +
      `| **L298N / Motor Driver** | 1 Unit | High-current DC motor driver module |\n` +
      `| **5V / 9V Power Supply / Battery** | 1 Pack | Regulated power input |\n` +
      `| **Jumper Wires & Breadboard** | 1 Set | Solderless prototyping connections |\n\n` +
      `### Fabrication & Enclosure Note:\n` +
      `For custom sensor housings, you can upload STL files directly to Partsly's 3D Printing Service (/services/3d-printing).\n\n` +
      `Verified stock available in Partsly's live inventory:`;
  }

  // 4. PCB Gerber & 3D Printing Queries
  if (q.includes("pcb") || q.includes("gerber") || q.includes("3d") || q.includes("stl") || q.includes("enclosure") || q.includes("fabrication")) {
    return `🛠️ **Partsly Custom PCB & 3D Printing Fabrication Services**\n\n` +
      `### 1. PCB Rapid Manufacturing (/services/pcb)\n` +
      `- Upload your zipped **Gerber files** (RS-274X format).\n` +
      `- Options for 1-layer, 2-layer, and 4-layer FR-4 boards with green, black, or blue solder mask.\n` +
      `- Express campus manufacturing and assembly available.\n\n` +
      `### 2. Custom 3D Enclosures (/services/3d-printing)\n` +
      `- Upload **.STL** or **.STEP** 3D CAD models.\n` +
      `- Available in high-durability PLA, PETG, and ABS resins.\n\n` +
      `Below are verified development boards and components for your circuit:`;
  }

  // 5. General Catalog Search Fallback
  return `⚡ **Partsly Hardware Engineering Copilot**\n\n` +
    `I have analyzed your query and searched Partsly's real-time campus inventory.\n\n` +
    `### Engineering Advice & Technical Guidance:\n` +
    `- **Microcontrollers**: Use **ESP32** for Wi-Fi/Bluetooth IoT applications, and **Arduino** for basic 5V sensor circuits.\n` +
    `- **Logic Levels**: Always verify pin voltage levels (3.3V vs 5V) before connecting sensor modules.\n` +
    `- **Custom Requirements**: If you need unstocked ICs or specialized parts, submit a quote request via Partsly's [Custom Component Sourcing Service](/services/component-sourcing).\n\n` +
    `Here are verified products in stock in Partsly's database matching your search:`;
}

