// The pricing page's questions. PricingFaq.astro shows them and gives search engines the
// same text as FAQPage data, so the two cannot disagree. Answers are HTML.

export type FaqItem = {
  question: string;
  answer: string;
};

export const PRICING_FAQ: FaqItem[] = [
  {
    question: 'Is there a trial?',
    answer:
      "Yes. You can try Pro free for 3 days, and you don't need a card or PayPal to start. When the trial ends, WePROXA goes back to the free tier unless you buy a license. The free tier itself has no time limit.",
  },
  {
    question: 'Which operating systems does WePROXA run on?',
    answer:
      'WePROXA runs on macOS 11 or later, Windows 10 and 11, and Linux (<code>.deb</code> and <code>.rpm</code> packages for x86_64 and ARM64). Linux support is a preview, so a few features are still missing. See <a href="/download/">Download</a> for every option.',
  },
  {
    question: 'How do I activate my license?',
    answer:
      'After you buy, Freemius emails you a license key. Go to <strong>Settings → License</strong> in WePROXA and enter the key to activate it.',
  },
  {
    question: 'Can I use my license on more than one computer?',
    answer:
      'Yes. One Pro license can be active on 2 devices at the same time. To move it to a third computer, use <strong>Settings → License → Deactivate</strong> on one of the two first. The License settings show how many activations you have used.',
  },
  {
    question: 'Can I buy licenses for my team?',
    answer:
      'Yes. Each developer needs a license, and each license works on 2 devices. To buy several at once, or if you have questions about a team purchase, <a href="/contact/">contact us</a>.',
  },
  {
    question: 'Is Pro a subscription?',
    answer:
      'The monthly and annual options are subscriptions. They renew automatically until you cancel. If you cancel, Pro stays active until the end of the period you paid for. Then WePROXA goes back to the free tier, and your rules and settings stay on your computer. The lifetime license is a single payment with no renewal.',
  },
  {
    question: 'How do I cancel a subscription?',
    answer:
      'Use the link in your Freemius receipt email, or sign in to the <a href="https://users.freemius.com/">Freemius customer portal</a>. You can also email us at <a href="mailto:contact@weproxa.com">contact@weproxa.com</a> and we will cancel it for you.',
  },
  {
    question: 'Do I get free updates?',
    answer:
      'Yes. Monthly and annual licenses include every update while the subscription is active. A lifetime license includes every future update.',
  },
  {
    question: 'Can I get a refund?',
    answer:
      "Yes, within 7 days of a payment, if a problem makes WePROXA unusable for you and we can't fix it. Email <a href=\"mailto:contact@weproxa.com\">contact@weproxa.com</a>. We look at each request, and Freemius sends approved refunds back to the card or PayPal account you paid with.",
  },
  {
    question: 'Is the payment secure?',
    answer:
      'Yes. <a href="https://freemius.com/">Freemius, Inc.</a> is our <a href="https://freemius.com/merchant-of-record/">Merchant of Record</a>. Freemius processes the payment, sends the invoice, and handles sales tax. We never see or store your card details.',
  },
  {
    question: 'I bought WePROXA Pro through Lemon Squeezy. What changes for me?',
    answer:
      'Your license keeps the terms it was sold with. It was a single payment that includes 1 year of updates from the purchase date. It works on one computer at a time, unless your purchase allowed more.',
  },
  {
    question: 'What are the free tier limits?',
    answer:
      'The free tier includes core tools with generous limits: up to 5 Map Local rules, 3 Map Remote rules, 10 Block List rules, 2 Breakpoint rules, 3 Network Conditioning rules, 2 Scripting rules, 1 workspace with up to 3 Scenarios, and 5 SSL interception hosts. Scenario import is included within those limits. Pro removes these limits and adds Scenario export, the advanced query builder with saved filters, network performance metrics, Map Local import/export, MCP integration, and the Blueprint color style.',
  },
];
