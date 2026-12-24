export type Tool = {
  slug: string; href: string; title: string; blurb: string; tag: string; category: string;
};

export const TOOLS: Tool[] = [
  { slug: "resume-builder", href: "/resume-builder", title: "Resume Builder", blurb: "Fill in a form, see the resume beside it and save it as a PDF.", tag: "Careers", category: "Careers" },
  { slug: "budget-planner", href: "/tools/budget-planner", title: "50/30/20 Budget Planner", blurb: "Split your monthly take-home pay into needs, wants and savings.", tag: "Money", category: "Personal Finance" },
  { slug: "invoice-generator", href: "/tools/invoice-generator", title: "Invoice Generator", blurb: "Make a simple invoice for freelance or small business work. Not a full GST tax invoice.", tag: "Business", category: "Personal Finance" },
  { slug: "are-you-rich", href: "/tools/are-you-rich", title: "Are You Rich? India Income Percentile", blurb: "See where your own yearly income ranks among adults in India.", tag: "Money", category: "Personal Finance" },
  { slug: "tax-regime-break-even", href: "/tax-regime-break-even", title: "Old vs New Tax Regime Break-Even", blurb: "See how much in deductions you need before the old regime costs less.", tag: "Tax", category: "Tax & Salary" },
  { slug: "credit-score", href: "/credit-score", title: "Credit Score in India", blurb: "See the score ranges, where to get your free yearly report and what to fix first.", tag: "Money", category: "Tax & Salary" },
  { slug: "number-to-words", href: "/tools/number-to-words", title: "Number to Words (Lakh / Crore)", blurb: "Write a rupee amount in words, as you would on a cheque.", tag: "Text", category: "Utilities" },
  { slug: "scientific-calculator", href: "/tools/scientific-calculator", title: "Scientific Calculator", blurb: "Work out powers, logs, roots, percentages and trigonometry.", tag: "Calculator", category: "Utilities" },
  { slug: "gpa-calculator", href: "/tools/gpa-calculator", title: "CGPA & Percentage Converter", blurb: "Work out your semester GPA and overall CGPA from grades and credits.", tag: "Students", category: "Careers" },
];
