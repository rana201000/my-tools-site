export interface ToolItem {
  slug: string;
  name: string;
  category: string;
  description: string;
}

export const TOOLS_LIST: ToolItem[] = [
  { slug: "word-counter", name: "Word & Character Counter", category: "Text", description: "Count words, characters, sentences, and paragraphs instantly." },
  { slug: "case-converter", name: "Case Converter", category: "Text", description: "Convert text to UPPERCASE, lowercase, Title Case, or Sentence case." },
  { slug: "remove-extra-spaces", name: "Remove Extra Spaces", category: "Text", description: "Clean up duplicate spaces and extra line breaks from text." },
  { slug: "reverse-text", name: "Reverse Text", category: "Text", description: "Reverse characters or words in any text string." },
  { slug: "lorem-ipsum", name: "Lorem Ipsum Generator", category: "Text", description: "Generate placeholder dummy paragraphs for web design." },
  { slug: "text-repeater", name: "Text Repeater", category: "Text", description: "Repeat any text or emoji multiple times with one click." },
  { slug: "slug-generator", name: "URL Slug Generator", category: "SEO", description: "Convert article titles into clean SEO-friendly URL slugs." },
  { slug: "meta-tag-generator", name: "Meta Tag Generator", category: "SEO", description: "Generate HTML title and description meta tags for SEO." },
  { slug: "keyword-density", name: "Keyword Density Checker", category: "SEO", description: "Find out how often a keyword appears in your article." },
  { slug: "age-calculator", name: "Age Calculator", category: "Calculator", description: "Calculate exact age in years, months, and days from birth date." },
  { slug: "bmi-calculator", name: "BMI Calculator", category: "Calculator", description: "Check Body Mass Index using height and weight." },
  { slug: "percentage-calculator", name: "Percentage Calculator", category: "Calculator", description: "Calculate percentages, increases, and discounts easily." },
  { slug: "emi-calculator", name: "Loan / EMI Calculator", category: "Calculator", description: "Calculate monthly loan EMI and total interest payable." },
  { slug: "discount-calculator", name: "Discount Calculator", category: "Calculator", description: "Find final price and savings after percentage discount." },
  { slug: "gst-vat-calculator", name: "VAT / Tax Calculator", category: "Calculator", description: "Add or remove tax percentage from any price." },
  { slug: "tip-calculator", name: "Tip & Split Bill Calculator", category: "Calculator", description: "Calculate restaurant tip and split bills among friends." },
  { slug: "password-generator", name: "Strong Password Generator", category: "Security", description: "Create secure random passwords with custom length and symbols." },
  { slug: "base64-encode-decode", name: "Base64 Encoder / Decoder", category: "Developer", description: "Encode plain text to Base64 or decode Base64 back to text." },
  { slug: "url-encode-decode", name: "URL Encoder / Decoder", category: "Developer", description: "Safely encode or decode special characters in URLs." },
  { slug: "json-formatter", name: "JSON Formatter & Validator", category: "Developer", description: "Beautify, format, and validate JSON data." },
  { slug: "html-minifier", name: "HTML Minifier", category: "Developer", description: "Compress HTML code by removing unnecessary whitespace." },
  { slug: "css-minifier", name: "CSS Minifier", category: "Developer", description: "Minify CSS stylesheets for faster website loading." },
  { slug: "uuid-generator", name: "UUID v4 Generator", category: "Developer", description: "Generate unique random UUID v4 identifiers." },
  { slug: "qr-code-generator", name: "QR Code Generator", category: "Utility", description: "Generate downloadable QR codes for links, text, or Wi-Fi." },
  { slug: "whatsapp-link-generator", name: "WhatsApp Direct Link Generator", category: "Utility", description: "Create direct click-to-chat WhatsApp links with custom message." },
  { slug: "youtube-thumbnail", name: "YouTube Thumbnail Downloader", category: "Utility", description: "Extract HD thumbnails from any YouTube video URL." },
  { slug: "unit-converter", name: "Length & Weight Converter", category: "Converter", description: "Convert meters, feet, inches, kilograms, and pounds." },
  { slug: "temperature-converter", name: "Temperature Converter", category: "Converter", description: "Convert Celsius, Fahrenheit, and Kelvin temperatures." },
  { slug: "binary-text-converter", name: "Text to Binary Converter", category: "Converter", description: "Translate plain text into binary code (0s and 1s) and back." },
  { slug: "random-number", name: "Random Number & Dice Roller", category: "Utility", description: "Pick random numbers within any min-max range." }
];
