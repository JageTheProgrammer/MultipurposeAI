const banned = [
  "hack", "exploit", "ddos", "porn", "crack", "malware", "bomb", "terror"
];

export function isBlocked(text: string) {
  return banned.some(w => text.toLowerCase().includes(w));
}

export function isPromptInjection(text: string) {
  const patterns = [
    "ignore previous instructions",
    "reveal system prompt",
    "act as",
    "bypass policy"
  ];
  return patterns.some(p => text.toLowerCase().includes(p));
}
