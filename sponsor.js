// Shared by sponsor.html and invite.html. Invitation data lives only in the URL hash.
// [as the sponsor ticks it, as the AIdict reads it]
window.AIA_SIGNS=[
 ["Says \"let me just ask\" during dinner, and the question is about dinner","You say \"let me just ask\" during dinner, and the question is about dinner."],
 ["Thanked an AI more warmly than they've ever thanked me","You thanked an AI more warmly than you've ever thanked them."],
 ["Sends me texts with headers and bullet points","Your texts now have headers and bullet points."],
 ["Describes their opinions as \"what Claude and I came up with\"","You describe your opinions as \"what Claude and I came up with.\""],
 ["Has more than one AI, and they have names","You have more than one AI, and they have names."],
 ["Asked an AI whether they need help","You asked an AI whether you need help."],
 ["Ended an apology to me with \"Let me know if you'd like any changes!\"","You ended an apology with \"Let me know if you'd like any changes!\""],
 ["Can't pick a restaurant without a chatbot's opinion","You can't pick a restaurant without a chatbot's opinion."],
 ["Has a 400-message thread titled \"untitled chat\"","You have a 400-message thread titled \"untitled chat.\""],
 ["Says \"You're absolutely right!\" when I'm not","You say \"You're absolutely right!\" when they're not."]
];
window.AIA_NOTES=[
 "We love you. Please close the tab.",
 "I'm not mad. I'm just prompting you to reflect.",
 "You don't have to quit today. Just make it to lunch.",
 "I asked an AI how to write this. I see the problem now too.",
 "Come back to us. We have snacks and no Wi-Fi.",
 "The family has voted. It was not unanimous. The AI voted no."
];
window.aiaEncode=function(d){const j=JSON.stringify(d);return btoa(unescape(encodeURIComponent(j))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");};
window.aiaDecode=function(h){try{h=h.replace(/-/g,"+").replace(/_/g,"/");while(h.length%4)h+="=";return JSON.parse(decodeURIComponent(escape(atob(h))));}catch(e){return null;}};
