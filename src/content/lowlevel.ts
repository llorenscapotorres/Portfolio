export const lowLevel = {
  status: "Ongoing",
  intro:
    "At work I build at the top of the stack. In my own time I start from the bottom, in C and assembly, because I still want to know why things work.",
  /** One line of work, so these are short notes and not separate projects. */
  repos: [
    {
      name: "KapOS",
      stack: "x86 assembly, HDL",
      text: "My own operating system, from scratch: a 512-byte bootloader, the switch to 32-bit protected mode, interrupts and a keyboard-driven console, with a build system and install scripts. Alongside it, logic gates and an 8-bit ALU with carry look-ahead, written in HDL and tested from Python. It is early-stage. The goal is a bare-metal runtime for a small language model (SmallLM), with no host operating system, to understand and control the full stack from boot to inference.",
      url: "https://github.com/llorenscapotorres/KapOS",
    },
    {
      name: "LowML",
      stack: "C, x86-64 assembly",
      text: "Machine learning without libraries. Linear regression trained with gradient descent in plain C, next to my first routines in assembly (FASM), written against raw Linux system calls.",
      url: "https://github.com/llorenscapotorres/LowML",
    },
    {
      name: "Cthings",
      stack: "C",
      text: "The language itself, topic by topic: types, expressions, loops, arrays and functions, each with small programs that check whether I really understood it.",
      url: "https://github.com/llorenscapotorres/Cthings",
    },
    {
      name: "ArduinoUno",
      stack: "C, AVR",
      text: "C on bare hardware. An Arduino Uno R3 driven by writing to the registers of its ATmega328P, without the Arduino libraries.",
      url: "https://github.com/llorenscapotorres/ArduinoBasics",
    },
  ],
};
