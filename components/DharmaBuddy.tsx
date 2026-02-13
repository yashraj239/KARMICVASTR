"use client";

import { useState } from "react";
import Image from "next/image";

export default function DharmaBuddy() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* AVATAR BUTTON */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "64px",
            height: "64px",
            borderRadius: "50%",
            background: "black",
            border: "2px solid white",
            padding: "4px",
            cursor: "pointer",
            zIndex: 9999,
          }}
        >
          <Image
            src="/dharma-buddy.png"
            alt="Dharma Buddy"
            width={56}
            height={56}
            style={{ borderRadius: "50%" }}
          />
        </button>
      )}

      {/* CHAT WINDOW */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "380px",
            height: "520px",
            background: "black",
            border: "2px solid white",
            borderRadius: "16px",
            zIndex: 9999,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* HEADER */}
          <div
            style={{
              height: "48px",
              background: "black",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 12px",
              borderBottom: "1px solid white",
              fontSize: "14px",
            }}
          >
            <span>🧘‍♂️ DHARMA-BUDDY</span>
            <button
              onClick={() => setOpen(false)}
              style={{
                background: "transparent",
                color: "white",
                border: "none",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>

          {/* BOTPRESS IFRAME */}
          <iframe
            src="https://cdn.botpress.cloud/webchat/v3.5/shareable.html?configUrl=https://files.bpcontent.cloud/2025/12/05/08/20251205084135-JJJV1MIH.json"
            style={{
              flex: 1,
              border: "none",
              background: "black",
            }}
            allow="clipboard-write; microphone"
          />
        </div>
      )}
    </>
  );
}
