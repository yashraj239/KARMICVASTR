"use client";
import { useEffect } from "react";

export default function DharmaBuddyChat() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.botpress.cloud/webchat/v3.5/inject.js";
    script.async = true;

    script.onload = () => {
      // @ts-ignore
      window.botpressWebChat.init({
        configUrl:
          "https://files.bpcontent.cloud/2025/12/05/08/20251205084135-JJJV1MIH.json",
      });
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return null;
}
