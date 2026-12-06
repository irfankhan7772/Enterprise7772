// Enterprise 7772 chatbot knowledge base + free, offline answer engine (no API, no cost).
// To update what the chatbot knows, edit ONLY the KB object below. Never add facts you have not verified.
const KB = {
  name: "Enterprise 7772",
  about: "Enterprise 7772 is an AI-focused company dedicated to helping individuals and businesses solve their problems through modern artificial intelligence technologies and innovative solutions.",
  services: [
    { n: "AI Automation", d: "We help businesses automate repetitive tasks, improve workflows, save time, and increase productivity through AI-powered automation." },
    { n: "AI Consultancy", d: "We provide AI consultancy to help individuals and businesses understand how artificial intelligence can benefit their operations and achieve their goals." },
    { n: "AI-Powered Problem Solving", d: "We help individuals and businesses identify challenges and develop suitable AI-based solutions to solve their problems." }
  ],
  email: "irfanullahkhan7772@gmail.com",
  phone: "03353588488",
  location: "Pakistan",
  help: "We can help your business through AI automation, AI consultancy, and customized AI-powered solutions designed to address your business challenges.",
  fallback: "I'm sorry, I don't have that information right now. Please contact our team for further assistance."
};

function localAnswer(q) {
  const t = " " + q.toLowerCase().replace(/[^a-z0-9\u0600-\u06ff' ]+/g, " ").replace(/\s+/g, " ").trim() + " ";
  const has = re => re.test(t);
  const contact = "Email: " + KB.email + "\nPhone: " + KB.phone + "\nLocation: " + KB.location;
  const list = KB.services.map((s, i) => (i + 1) + ". " + s.n).join("\n");
  const find = n => KB.services.find(s => s.n === n).d;

  if (has(/ (hi|hello|hey|salam|assalam|assalamualaikum|good (morning|afternoon|evening)) /))
    return "Hello! Welcome to " + KB.name + ". I can tell you about our services and how to contact us. What would you like to know?";
  if (has(/ (thanks|thank you|thx|shukriya|bye|goodbye) /))
    return "You're welcome! If you need anything else, just ask or contact our team:\n" + contact;
  if (has(/e ?mail|gmail/)) return "You can contact us at " + KB.email + ".";
  if (has(/phone|number|mobile|whatsapp|call |telephone|cell /))
    return "You can reach us at " + KB.phone + ".";
  if (has(/contact|reach|get in touch|talk to|speak|consultation|appointment|book |hire/))
    return "You can contact the " + KB.name + " team here:\n" + contact;
  if (has(/where|location|located|address|based|office|city|country|pakistan/))
    return "Our company is based in " + KB.location + "." + (has(/street|full address|exact|detailed|complete address/) ? " I don't have a more detailed address right now. Please contact our team for further assistance." : "");
  if (has(/pric|cost|fee |fees|charge|quote|budget|hours|timing|team|staff|founder|ceo|owner|industr|client|portfolio|chatbot|generative|machine learning| ml |agent|process|timeline|how long|payment|career|job|social media|branch/))
    return KB.fallback + "\n\nWhat I can tell you about is our services:\n" + list + "\n\nOr contact us directly:\n" + contact;
  if (has(/automat|repetitive|workflow|productiv/)) return find("AI Automation");
  if (has(/consult|advice|advis|guidance/)) return find("AI Consultancy") + "\n\nTo speak with our team, contact us:\n" + contact;
  if (has(/problem|challenge|solve|solving|solution/)) return find("AI-Powered Problem Solving");
  if (has(/help|benefit|my business|how can you|how can your|how do you/)) return KB.help;
  if (has(/service|offer|provide|what do you do|what you do|products?/))
    return KB.name + " provides these services:\n" + list + "\n\nAsk me about any of them for more details.";
  if (has(/company name|your name|name of|who are you|about (you|your|us|the company|enterprise)|tell me about|what is enterprise|what does enterprise|what is 7772|your company|the company/))
    return "Our company name is " + KB.name + ". " + KB.about;
  return KB.fallback + "\n\nYou can contact our team:\n" + contact;
}
if (typeof module !== "undefined") module.exports = { localAnswer, KB };
