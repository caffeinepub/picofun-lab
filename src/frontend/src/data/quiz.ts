export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  answer: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Which pin type is used to make an LED blink on the Pico?",
    options: ["GPIO", "SPI", "I2C", "UART"],
    answer: "GPIO",
  },
  {
    id: 2,
    question: "What resistor value is typically used in series with an LED?",
    options: ["10Ω", "330Ω", "1000Ω", "47Ω"],
    answer: "330Ω",
  },
  {
    id: 3,
    question: "What does PWM stand for?",
    options: [
      "Pulse Width Modulation",
      "Power Wave Mode",
      "Pico Wire Method",
      "Pulse Wave Measurement",
    ],
    answer: "Pulse Width Modulation",
  },
  {
    id: 4,
    question: "Which ADC channel is the Pico's built-in temperature sensor on?",
    options: ["Channel 0", "Channel 2", "Channel 4", "Channel 1"],
    answer: "Channel 4",
  },
  {
    id: 5,
    question: "What sensor is used for Motion Detection in the experiments?",
    options: ["DHT11", "LDR", "PIR", "HC-SR04"],
    answer: "PIR",
  },
];
