// components/Theme.ts
const Theme = {
 paragraph: "text-white leading-relaxed",
 quote: "border-l-2 border-gray-700 pl-4 italic text-gray-300",
 heading: {
   h1: "text-white font-bold text-2xl",
   h2: "text-white font-bold text-xl",
   h3: "text-white font-semibold text-lg",
 },
 list: {
   ol: "list-decimal ml-6 text-white",
   ul: "list-disc ml-6 text-white",
   listitem: "mb-1",
 },
 text: {
   bold: "font-bold",
   italic: "italic",
   underline: "underline",
   strikethrough: "line-through",
 },
 link: "text-blue-400 underline",
 code: "bg-gray-800 text-green-400 px-1 rounded",
 image: "mx-auto",
 placeholder: "text-gray-400",
};

export default Theme;
