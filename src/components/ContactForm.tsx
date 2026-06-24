/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, MessageSquare, Check, Copy, ArrowUpRight, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function ContactForm() {
  const [copiedText, setCopiedText] = useState<'email' | 'wechat' | null>(null);

  const handleCopy = (text: string, type: 'email' | 'wechat') => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2500);
  };

  return (
    <div id="contact-wrapper" className="max-w-4xl mx-auto px-4">
      {/* Dual Swatch Layout - Perfectly Balanced */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto">
        {/* Email Card */}
        <div
          id="contact-email-card"
          onClick={() => handleCopy(PERSONAL_INFO.contact.email, 'email')}
          className="group relative bg-white border border-black/[0.06] rounded-3xl p-6 md:p-8 hover:border-blue-600/30 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col overflow-hidden"
        >
          {/* Subtle Accent Glow */}
          <div className="absolute -top-12 -right-12 w-24 h-24 bg-blue-50 rounded-full blur-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-neutral-50 border border-black/[0.03] flex items-center justify-center text-neutral-700 group-hover:bg-blue-600 group-hover:text-white group-hover:border-transparent transition-all duration-300">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono tracking-wider text-neutral-400 group-hover:text-blue-600 transition-colors duration-300 flex items-center gap-1">
                {copiedText === 'email' ? '已复制 / COPIED!' : '点击复制 / CLICK TO COPY'}
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <span className="text-[10px] font-mono tracking-widest text-neutral-400 font-bold uppercase block">
              邮箱 / EMAIL
            </span>
            <h4 className="text-sm sm:text-base md:text-lg font-mono font-bold text-neutral-800 group-hover:text-neutral-950 transition-colors mt-1 select-all break-all">
              {PERSONAL_INFO.contact.email}
            </h4>
          </div>
        </div>

        {/* WeChat Card */}
        <div
          id="contact-wechat-card"
          onClick={() => handleCopy(PERSONAL_INFO.contact.wechat, 'wechat')}
          className="group relative bg-white border border-black/[0.06] rounded-3xl p-6 md:p-8 hover:border-blue-600/30 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col overflow-hidden"
        >
          {/* Subtle Accent Glow */}
          <div className="absolute -top-12 -right-12 w-24 h-24 bg-blue-50 rounded-full blur-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-neutral-50 border border-black/[0.03] flex items-center justify-center text-neutral-700 group-hover:bg-blue-600 group-hover:text-white group-hover:border-transparent transition-all duration-300">
                <MessageSquare className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono tracking-wider text-neutral-400 group-hover:text-blue-600 transition-colors duration-300 flex items-center gap-1">
                {copiedText === 'wechat' ? '已复制 / COPIED!' : '点击复制 / CLICK TO COPY'}
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <span className="text-[10px] font-mono tracking-widest text-neutral-400 font-bold uppercase block">
              电话/微信 / PHONE & WECHAT
            </span>
            <h4 className="text-sm sm:text-base md:text-lg font-mono font-bold text-neutral-800 group-hover:text-neutral-950 transition-colors mt-1 select-all">
              {PERSONAL_INFO.contact.wechat}
            </h4>
          </div>
        </div>
      </div>

      {/* Floating Interactive Notification Toast Bar */}
      <div className="h-12 mt-8 flex justify-center items-center">
        {copiedText && (
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-full text-white text-xs font-mono shadow-xl animate-fade-in">
            <Check className="w-3.5 h-3.5 text-green-400" />
            <span>已成功将 {copiedText === 'email' ? '电子邮箱' : '微信号'} 复制至剪切板</span>
          </div>
        )}
      </div>
    </div>
  );
}
