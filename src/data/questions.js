const questions = [
  {
    id: 1,
    question: "Co znamená zkratka LAN?",
    difficulty: 1,
    answers: [
      "Local Area Network",
      "Large Access Network",
      "Long Area Node",
      "Logical Access Network"
    ],
    correctAnswer: 0
  },
  {
    id: 2,
    question: "Kolik vrstev má referenční model ISO/OSI?",
    difficulty: 1,
    answers: ["4", "5", "7", "8"],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "Kolik bitů obsahuje IPv4 adresa?",
    difficulty: 1,
    answers: ["16 bitů", "32 bitů", "64 bitů", "128 bitů"],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "Který protokol překládá doménová jména na IP adresy?",
    difficulty: 1,
    answers: ["HTTP", "FTP", "DNS", "DHCP"],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Která vrstva modelu ISO/OSI zajišťuje směrování paketů?",
    difficulty: 2,
    answers: ["Fyzická", "Síťová", "Relační", "Aplikační"],
    correctAnswer: 1
  },
  {
    id: 6,
    question: "Které zařízení propojuje různé počítačové sítě?",
    difficulty: 1,
    answers: ["Switch", "Hub", "Router", "Repeater"],
    correctAnswer: 2
  },
  {
    id: 7,
    question: "Jaký je hlavní rozdíl mezi TCP a UDP?",
    difficulty: 2,
    answers: [
      "TCP je spolehlivý, UDP nezaručuje doručení",
      "UDP je spolehlivější než TCP",
      "TCP se používá pouze pro webové stránky",
      "Mezi nimi není žádný rozdíl"
    ],
    correctAnswer: 0
  },
  {
    id: 8,
    question: "Který protokol automaticky přiděluje zařízením IP adresy?",
    difficulty: 2,
    answers: ["DNS", "DHCP", "FTP", "SMTP"],
    correctAnswer: 1
  },
  {
    id: 9,
    question: "Jaká je délka IPv6 adresy?",
    difficulty: 2,
    answers: ["32 bitů", "64 bitů", "128 bitů", "256 bitů"],
    correctAnswer: 2
  },
  {
    id: 10,
    question: "Která vrstva ISO/OSI pracuje s MAC adresami?",
    difficulty: 2,
    answers: [
      "Síťová",
      "Transportní",
      "Linková",
      "Prezentační"
    ],
    correctAnswer: 2
  },
  {
    id: 11,
    question: "Jaký protokol se standardně používá pro odesílání e-mailů?",
    difficulty: 2,
    answers: ["SMTP", "POP3", "IMAP", "DNS"],
    correctAnswer: 0
  },
  {
    id: 12,
    question: "Jaká je výchozí portová hodnota protokolu HTTPS?",
    difficulty: 2,
    answers: ["21", "80", "443", "8080"],
    correctAnswer: 2
  },
  {
    id: 13,
    question: "Která z následujících adres patří do privátního rozsahu IPv4?",
    difficulty: 3,
    answers: [
      "8.8.8.8",
      "192.168.1.10",
      "1.1.1.1",
      "208.67.222.222"
    ],
    correctAnswer: 1
  },
  {
    id: 14,
    question: "Jaká je hlavní funkce protokolu ARP?",
    difficulty: 3,
    answers: [
      "Překlad doménového jména na IP adresu",
      "Překlad IPv4 adresy na MAC adresu",
      "Přidělování IP adres",
      "Šifrování síťové komunikace"
    ],
    correctAnswer: 1
  },
  {
    id: 15,
    question: "Kolik použitelných IP adres pro zařízení nabízí podsíť s maskou /24?",
    difficulty: 3,
    answers: ["128", "254", "256", "255"],
    correctAnswer: 1
  }
];

export default questions;