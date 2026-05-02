function sendMessage() {
    let inputField = document.getElementById("user-input");
    let input = inputField.value.trim();
    let chatBox = document.getElementById("chat-box");

    if (input === "") return;

    // Show user message
    chatBox.innerHTML += `<p class="user"><b>You:</b> ${input}</p>`;

    // Get bot response
    let response = getBotResponse(input.toLowerCase());

    // Show bot response
    chatBox.innerHTML += `<p class="bot"><b>Bot:</b> ${response}</p>`;

    // Clear input
    inputField.value = "";

    // Auto scroll
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Smart chatbot logic
function getBotResponse(input) {

    const responses = [
        {
            keywords: ["hello", "hi", "hey"],
            reply: "Hello! Welcome to our cloud bus system. How can I assist you?"
        },
        {
            keywords: ["book", "ticket"],
            reply: "You can book your bus ticket using our online system easily."
        },
        {
            keywords: ["price", "cost", "fare"],
            reply: "Ticket prices depend on the destination and distance."
        },
        {
            keywords: ["destination", "where"],
            reply: "We provide trips to cities like Casablanca, Rabat, Marrakech, and more."
        },
        {
            keywords: ["time", "schedule"],
            reply: "Our buses operate daily from 8 AM to 10 PM."
        },
        {
            keywords: ["cancel"],
            reply: "You can cancel your ticket from your account dashboard."
        },
        {
            keywords: ["payment"],
            reply: "We support secure online payments for all bookings."
        },
        {
            keywords: ["bye"],
            reply: "Goodbye! Have a great day 😊"
        }
    ];

    // Search for matching keyword
    for (let item of responses) {
        for (let word of item.keywords) {
            if (input.includes(word)) {
                return item.reply;
            }
        }
    }

    // Default response
    return "I'm not sure I understand. Can you try asking differently?";
}