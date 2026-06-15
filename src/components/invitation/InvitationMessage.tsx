"use client";

import { useInView } from "@/hooks/useInView";
import updateEnvPath from "@/utils/updateEnvPath";

const messages = [
  {
    role: "新郎",
    name: "直人",
    icon: "🌿",
    image: updateEnvPath("/images/groom.jpg"),
    alt: "新郎 直人",
    text: "大切な皆さんに祝福していただける日を、心から楽しみにしています。どうぞよろしくお願いいたします。",
  },
  {
    role: "新婦",
    name: "結衣",
    icon: "🌸",
    image: updateEnvPath("/images/bride.jpg"),
    alt: "新婦 結衣",
    text: "こんなにも素晴らしい方々に見守っていただける幸せを感じています。当日、皆さんと笑顔でお会いできることが今から楽しみです。",
  },
];

export function InvitationMessage() {
  const { ref, isInView } = useInView();

  return (
    <section
      ref={ref}
      className="py-20 md:py-28 px-6"
      style={{ background: "var(--color-beige-light)" }}
    >
      {/* 上部の装飾ライン */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-12 opacity-20"
        style={{ background: "var(--color-text-light)" }}
      />

      <div className="max-w-2xl mx-auto">
        {/* ヘッダー */}
        <div
          className="text-center mb-14 transition-all duration-700"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? "translateY(0)" : "translateY(16px)",
          }}
        >
          <div className="decorative-line mb-6">
            <span
              className="text-xs tracking-[0.2em] uppercase"
              style={{ color: "var(--color-text-light)", fontFamily: "var(--font-rounded)" }}
            >
              Message
            </span>
          </div>
          <h2
            className="text-2xl md:text-4xl font-bold tracking-[0.15em]"
            style={{ fontFamily: "var(--font-yomogi)", color: "var(--color-text-dark)" }}
          >
            ふたりより
          </h2>
        </div>

        {/* メッセージカード */}
        <div className="space-y-12">
          {messages.map((msg, i) => (
            <div
              key={msg.role}
              className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start transition-all duration-700"
              style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? "translateY(0)" : "translateY(20px)",
                transitionDelay: `${200 + i * 150}ms`,
              }}
            >
              {/* 写真 */}
              <div className="flex-shrink-0 mx-auto sm:mx-0">
                <div
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden"
                  style={{
                    border: "3px solid var(--color-border)",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                  }}
                >
                  <img
                    src={msg.image}
                    alt={msg.alt}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* テキスト */}
              <div className="flex-1 text-center sm:text-left">
                {/* ロール */}
                <p
                  className="text-xs tracking-[0.25em] mb-3"
                  style={{ color: "var(--color-text-light)", fontFamily: "var(--font-rounded)" }}
                >
                  {msg.icon} {msg.role} {msg.name} より
                </p>

                {/* 本文 */}
                <p
                  className="text-sm sm:text-base leading-[2.4] tracking-wider sm:pl-4 sm:border-l-2"
                  style={{
                    color: "var(--color-text)",
                    fontFamily: "var(--font-mincho)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  {msg.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
