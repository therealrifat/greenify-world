export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "submit-request",
    question: "How do I submit a collection request?",
    answer:
      "Sign in and open Request Waste Pickup. Choose the waste categories, enter your estimated quantities, provide your address and active service area, then select a date and time slot. Review everything before submitting your request.",
  },
  {
    id: "fee-calculation",
    question: "How is my collection fee calculated?",
    answer:
      "You see an estimated fee before submitting based on each category's rate per kilogram and your estimated quantity. When the operator collects your waste, they record the actual weight and the final collection fee is updated before payment.",
  },
  {
    id: "after-submit",
    question: "What happens after I submit my request?",
    answer:
      "An admin reviews and approves the request, then assigns an active operator. The operator schedules and collects the waste, records actual weights, and issues the invoice. Once you pay, the materials are sorted and processed for recycling.",
  },
  {
    id: "service-areas",
    question: "How do I know if my area is covered?",
    answer:
      "The pickup form lists only active service areas managed by our team. If your area is not listed yet, check back soon as new areas are added.",
  },
  {
    id: "materials",
    question: "Which materials can I recycle?",
    answer:
      "Common categories include Plastic, Paper, Glass, Metal, Organic waste, and Electronics. Keep dry recyclables clean and separate food scraps and e-waste into their own categories for safer handling.",
  },
  {
    id: "payment",
    question: "When do I pay the collection fee?",
    answer:
      "Payment is due after collection, once the actual weight and final fee are recorded. Open your request details and select Pay Now to continue to the secure payment gateway.",
  },
];
