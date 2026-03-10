// Script principal pour NomadGo

// ===========================
// CHATBOT FAQ
// ===========================

const FAQ_DATA = [
  {
    id: 1,
    question: "Comment réserver un van ?",
    answer:
      "Pour réserver un van, rendez-vous sur la page 'Nos Vans', sélectionnez le van de votre choix, et cliquez sur 'Réserver'. Remplissez ensuite le formulaire avec vos informations et vos dates.",
  },
  {
    id: 2,
    question: "Quel est l'âge minimum pour louer un van ?",
    answer: "L'âge minimum requis est de 21 ans. Vous devez présenter un permis de conduire valide lors de la location.",
  },
  {
    id: 3,
    question: "Les assurances sont-elles incluses ?",
    answer: "Oui, une assurance de base est incluse dans le prix de la location. Vous pouvez ajouter une couverture complémentaire lors de la réservation pour plus de protection.",
  },
  {
    id: 4,
    question: "Puis-je annuler ma réservation ?",
    answer: "Oui, vous pouvez annuler gratuitement jusqu'à 7 jours avant votre arrivée. Les annulations moins de 7 jours avant sont soumises à une retenue de 30% du prix total.",
  },
  {
    id: 5,
    question: "Les vans sont-ils équipés d'une cuisine ?",
    answer: "Oui, tous nos vans sont équipés d'une kitchenette complète avec réchaud, réfrigérateur et ustensiles de cuisine essentiels.",
  },
  {
    id: 6,
    question: "Y a-t-il une connexion Wi-Fi ?",
    answer: "Certains de nos vans premium disposent d'une connectivité Wi-Fi portable. Vous pouvez demander cette option lors de la réservation moyennant un supplément.",
  },
  {
    id: 7,
    question: "Quels sont les frais supplémentaires ?",
    answer:
      "Les frais supplémentaires peuvent inclure : l'assurance complémentaire, le Wi-Fi portable, les équipements spéciaux (lits bébé, chaises de camping), et les services de ménage optionnels.",
  },
  {
    id: 8,
    question: "Comment puis-je vous contacter ?",
    answer: "Vous pouvez nous contacter via le formulaire de contact sur la page 'Contact', par email à contact@nomadgo.com, ou par téléphone au +33 1 23 45 67 89.",
  },
  {
    id: 9,
    question: "Quel kilométrage est inclus ?",
    answer: "Le kilométrage illimité est inclus dans toutes nos offres. Vous pouvez rouler autant que vous le souhaitez sans frais supplémentaires.",
  },
  {
    id: 10,
    question: "Puis-je sortir de France ?",
    answer: "Oui, vous pouvez sortir de France, mais certaines destinations peuvent nécessiter une extension d'assurance. Consultez les conditions spécifiques lors de votre réservation.",
  },
];

class ChatbotFAQ {
  constructor() {
    this.toggle = document.getElementById("chatbot-toggle");
    this.window = document.getElementById("chatbot-window");
    this.close = document.getElementById("chatbot-close");
    this.messagesDiv = document.getElementById("chatbot-messages");
    this.input = document.getElementById("chatbot-input");
    this.sendBtn = document.getElementById("chatbot-send-btn");
    this.sendBtnNew = document.getElementById("chatbot-send");
    this.isOpen = false;
    this.messages = [];

    this.init();
  }

  init() {
    // Event listeners
    if (this.toggle) this.toggle.addEventListener("click", () => this.toggleChat());
    if (this.close) this.close.addEventListener("click", () => this.closeChat());
    if (this.input) {
      this.input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") this.sendMessage();
      });
    }
    if (this.sendBtnNew) this.sendBtnNew.addEventListener("click", () => this.sendMessage());

    // Load chat state from localStorage
    this.loadChatState();

    // Display initial message with FAQ options
    this.showWelcomeMessage();
  }

  loadChatState() {
    const saved = localStorage.getItem("chatbot-open");
    if (saved === "true") {
      this.openChat();
    }
  }

  saveChatState() {
    localStorage.setItem("chatbot-open", this.isOpen ? "true" : "false");
  }

  toggleChat() {
    if (this.isOpen) {
      this.closeChat();
    } else {
      this.openChat();
    }
  }

  openChat() {
    this.isOpen = true;
    this.window.classList.add("active");
    this.toggle.classList.add("active");
    this.saveChatState();
    setTimeout(() => {
      if (this.input) this.input.focus();
    }, 300);
  }

  closeChat() {
    this.isOpen = false;
    this.window.classList.remove("active");
    this.toggle.classList.remove("active");
    this.saveChatState();
  }

  showWelcomeMessage() {
    this.addBotMessage("Bonjour ! 👋 Je suis l'assistant FAQ de NomadGo. Comment puis-je vous aider ?");
    this.displayFAQOptions();
  }

  displayFAQOptions() {
    const buttonsDiv = document.createElement("div");
    buttonsDiv.className = "faq-buttons";

    FAQ_DATA.forEach((faq) => {
      const btn = document.createElement("button");
      btn.className = "faq-btn";
      btn.textContent = faq.question;
      btn.addEventListener("click", () => this.handleFAQClick(faq));
      buttonsDiv.appendChild(btn);
    });

    const messageDiv = document.createElement("div");
    messageDiv.className = "message bot";
    messageDiv.appendChild(buttonsDiv);
    this.messagesDiv.appendChild(messageDiv);
    this.scrollToBottom();
  }

  handleFAQClick(faq) {
    this.addUserMessage(faq.question);
    setTimeout(() => {
      this.addBotMessage(faq.answer);
    }, 300);
  }

  sendMessage() {
    const text = this.input.value.trim();
    if (!text) return;

    this.addUserMessage(text);
    this.input.value = "";

    // Search for matching FAQ
    const matchedFAQ = this.searchFAQ(text);
    setTimeout(() => {
      if (matchedFAQ) {
        this.addBotMessage(matchedFAQ.answer);
      } else {
        this.addBotMessage("Je n'ai pas trouvé de réponse à votre question. Pour plus d'aide, consultez notre page de contact ou appelez-nous au +33 1 23 45 67 89.");
      }
    }, 400);
  }

  searchFAQ(query) {
    const lowerQuery = query.toLowerCase();
    return FAQ_DATA.find((faq) => faq.question.toLowerCase().includes(lowerQuery) || faq.answer.toLowerCase().includes(lowerQuery));
  }

  addUserMessage(text) {
    this.addMessage(text, "user");
  }

  addBotMessage(text) {
    this.addMessage(text, "bot");
  }

  addMessage(text, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${sender}`;

    const bubble = document.createElement("div");
    bubble.className = "message-bubble";
    bubble.textContent = text;

    messageDiv.appendChild(bubble);
    this.messagesDiv.appendChild(messageDiv);
    this.scrollToBottom();
  }

  scrollToBottom() {
    this.messagesDiv.scrollTop = this.messagesDiv.scrollHeight;
  }
}

// Initialize chatbot when DOM is ready
function initChatbot() {
  new ChatbotFAQ();
}

document.addEventListener("DOMContentLoaded", function () {
  console.log("NomadGo app loaded");

  // Initialize chatbot
  initChatbot();

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});

// Fonction utilitaire pour faire des appels API
async function apiCall(url, method = "GET", data = null) {
  const options = {
    method: method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (data) {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, options);
    return await response.json();
  } catch (error) {
    console.error("Erreur API:", error);
    throw error;
  }
}
