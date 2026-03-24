export type Difficulty = "Beginner" | "Intermediate" | "Hard";

export interface Experiment {
  id: string;
  title: string;
  difficulty: Difficulty;
  description: string;
  objective: string;
  hardware: string[];
  output: string;
  color: string;
  icon: string;
  code: string;
}

export const experiments: Experiment[] = [
  {
    id: "blink-led",
    title: "Blink LED",
    difficulty: "Beginner",
    description: "Control an LED using GPIO output pins on the Pico.",
    objective: "Learn to control an LED using GPIO output",
    hardware: [
      "Connect LED positive (+) to GP15 pin",
      "Connect LED negative (-) to GND via 330Ω resistor",
      "Connect Pico USB to computer",
    ],
    output:
      "The LED blinks on and off every 0.5 seconds, demonstrating basic GPIO control.",
    color: "#E8F4FD",
    icon: "💡",
    code: `from machine import Pin
import time

led = Pin(15, Pin.OUT)

while True:
    led.value(1)   # Turn LED ON
    time.sleep(0.5)
    led.value(0)   # Turn LED OFF
    time.sleep(0.5)
`,
  },
  {
    id: "button-led",
    title: "Button LED",
    difficulty: "Beginner",
    description: "Control an LED with a push button using GPIO input/output.",
    objective: "Control an LED with a push button using GPIO input/output",
    hardware: [
      "Connect LED to GP15 with 330Ω resistor to GND",
      "Connect push button between GP14 and GND",
      "Enable internal pull-up resistor on GP14",
    ],
    output:
      "LED turns ON when button is pressed, OFF when released — shows digital input reading.",
    color: "#E8F8F0",
    icon: "🔘",
    code: `from machine import Pin

led = Pin(15, Pin.OUT)
button = Pin(14, Pin.IN, Pin.PULL_UP)

while True:
    if button.value() == 0:  # Button pressed (active LOW)
        led.value(1)         # Turn LED ON
    else:
        led.value(0)         # Turn LED OFF
`,
  },
  {
    id: "buzzer-sound",
    title: "Buzzer Sound",
    difficulty: "Intermediate",
    description: "Generate tones using PWM on a passive buzzer.",
    objective: "Generate tones using PWM on a passive buzzer",
    hardware: [
      "Connect buzzer positive to GP15",
      "Connect buzzer negative to GND",
      "Use PWM to set frequency and duty cycle",
    ],
    output: "Buzzer plays a tone sequence demonstrating PWM frequency control.",
    color: "#FFF8E8",
    icon: "🔊",
    code: `from machine import Pin, PWM
import time

buzzer = PWM(Pin(15))

# Notes: frequency in Hz
notes = [262, 294, 330, 349, 392, 440, 494, 523]

for freq in notes:
    buzzer.freq(freq)
    buzzer.duty_u16(30000)  # 50% duty cycle
    time.sleep(0.3)

buzzer.duty_u16(0)  # Silence
buzzer.deinit()
`,
  },
  {
    id: "light-sensor",
    title: "Light Sensor",
    difficulty: "Intermediate",
    description: "Read analog light intensity using a photoresistor and ADC.",
    objective: "Read analog light intensity using a photoresistor and ADC",
    hardware: [
      "Connect photoresistor between 3.3V and GP26 (ADC0)",
      "Connect 10kΩ pull-down resistor between GP26 and GND",
      "Read ADC value in code",
    ],
    output:
      "Serial monitor shows changing ADC values as light intensity varies.",
    color: "#FFFCE8",
    icon: "☀️",
    code: `from machine import ADC
import time

light = ADC(26)  # GP26 = ADC0

while True:
    raw = light.read_u16()          # 0 – 65535
    voltage = raw * 3.3 / 65535
    percent = int(raw / 65535 * 100)
    print(f"ADC: {raw}  Voltage: {voltage:.2f}V  Light: {percent}%")
    time.sleep(0.5)
`,
  },
  {
    id: "temperature-sensor",
    title: "Temperature Sensor",
    difficulty: "Hard",
    description:
      "Read temperature using the Pico's built-in temperature sensor.",
    objective: "Read temperature using the Pico's built-in temperature sensor",
    hardware: [
      "No external hardware needed",
      "Use ADC channel 4 (internal sensor)",
      "Convert ADC reading to Celsius in code",
    ],
    output:
      "Terminal displays current temperature in Celsius, updated every second.",
    color: "#FEE8E8",
    icon: "🌡️",
    code: `from machine import ADC
import time

sensor = ADC(4)  # Built-in temperature sensor

while True:
    raw = sensor.read_u16()
    voltage = raw * 3.3 / 65535
    # Formula from Pico datasheet
    temperature = 27 - (voltage - 0.706) / 0.001721
    print(f"Temperature: {temperature:.1f} °C")
    time.sleep(1)
`,
  },
  {
    id: "motion-detection",
    title: "Motion Detection",
    difficulty: "Hard",
    description: "Detect movement using a PIR sensor and trigger an alert.",
    objective: "Detect movement using a PIR sensor and trigger an alert",
    hardware: [
      "Connect PIR sensor VCC to 5V pin",
      "Connect PIR GND to GND",
      "Connect PIR OUT to GP14",
    ],
    output:
      "LED or buzzer activates when motion is detected; deactivates after 2 seconds.",
    color: "#F0E8FE",
    icon: "🚶",
    code: `from machine import Pin
import time

pir = Pin(14, Pin.IN)   # PIR sensor output
led = Pin(15, Pin.OUT)  # Alert LED

print("Motion Detection Ready...")

while True:
    if pir.value() == 1:  # Motion detected
        print("Motion detected!")
        led.value(1)
        time.sleep(2)
        led.value(0)
    time.sleep(0.1)
`,
  },
];

export const difficultyColors: Record<Difficulty, string> = {
  Beginner: "bg-green-100 text-green-700",
  Intermediate: "bg-yellow-100 text-yellow-700",
  Hard: "bg-red-100 text-red-700",
};
