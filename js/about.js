const faqList = document.getElementById("faqList");

function createFaqItem(faq) {
  const item = document.createElement("article");
  item.classList.add("faq-item");

  const question = document.createElement("button");
  question.type = "button";
  question.classList.add("faq-question");
  question.appendChild(createTextElement("span", faq.question, ""));

  // Ndërron vetëm shenja + ose –, pyetja mbetet e njëjtë.
  const sign = createTextElement("span", "+", "faq-sign");
  question.appendChild(sign);

  const answer = createTextElement("p", faq.answer, "faq-answer");
  connectToggle(question, answer, sign, "+", "–");

  item.appendChild(question);
  item.appendChild(answer);
  return item;
}

function showFaqs() {
  for (const faq of faqs) {
    faqList.appendChild(createFaqItem(faq));
  }
}

showFaqs();