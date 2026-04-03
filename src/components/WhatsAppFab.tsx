import { MessageCircle } from "lucide-react";

export default function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/923000000000"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg wa-pulse hover:scale-110 transition-transform"
      aria-label="WhatsApp"
    >
      <MessageCircle size={28} className="text-card" fill="currentColor" />
    </a>
  );
}
