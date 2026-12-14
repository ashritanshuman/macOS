import React from 'react';
import { AppId } from '@/shared/types/os';

interface AppIconProps {
  appId: AppId;
  size?: number;
  trashHasItems?: boolean;
  className?: string;
}

export const AppIcon: React.FC<AppIconProps> = ({
  appId,
  size = 48,
  trashHasItems = false,
  className = '',
}) => {
  const commonProps = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    className: `shrink-0 select-none drop-shadow-[0_4px_10px_rgba(0,0,0,0.28)] ${className}`,
    'aria-hidden': true as const,
  };

  switch (appId) {
    case 'finder':
      return (
        <svg {...commonProps}>
          <defs>
            <linearGradient id="finder-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60B8FF" />
              <stop offset="100%" stopColor="#1A6BFF" />
            </linearGradient>
            <linearGradient id="finder-light" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F9FF" />
              <stop offset="100%" stopColor="#CBE1FF" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#finder-bg)" />
          <path d="M32 4h14a14 14 0 0 1 14 14v28a14 14 0 0 1-14 14H32c-4-16-4-40 0-56z" fill="url(#finder-light)" />
          <path d="M33 4c-3.5 14-3.5 42 0 56" stroke="#1854C6" strokeWidth="1.5" opacity="0.35" fill="none" />
          <rect x="20" y="21" width="3.5" height="7" rx="1.75" fill="#173D7A" />
          <rect x="41" y="21" width="3.5" height="7" rx="1.75" fill="#173D7A" />
          <path d="M18 40c4.5 5 10 7 14 7s9.5-2 14-7" stroke="#173D7A" strokeWidth="3" strokeLinecap="round" fill="none" />
          <rect x="4" y="4" width="56" height="56" rx="14" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" fill="none" />
        </svg>
      );

    case 'projects':
      return (
        <svg {...commonProps}>
          <defs>
            <linearGradient id="proj-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#64D2FF" />
              <stop offset="100%" stopColor="#0A84FF" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#proj-bg)" />
          <path d="M14 21a4 4 0 0 1 4-4h9l3.5 4H46a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V21z" fill="rgba(255,255,255,0.28)" />
          <rect x="14" y="24" width="36" height="23" rx="4" fill="rgba(255,255,255,0.9)" />
          <rect x="19" y="29" width="11" height="6" rx="2" fill="#0A84FF" opacity="0.85" />
          <rect x="34" y="29" width="11" height="6" rx="2" fill="#5E5CE6" opacity="0.75" />
          <rect x="19" y="38" width="26" height="4" rx="2" fill="#94A3B8" opacity="0.55" />
          <rect x="4" y="4" width="56" height="56" rx="14" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" fill="none" />
        </svg>
      );

    case 'skills':
      return (
        <svg {...commonProps}>
          <defs>
            <linearGradient id="skills-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#BF5AF2" />
              <stop offset="100%" stopColor="#5E5CE6" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#skills-bg)" />
          <rect x="16" y="17" width="13" height="13" rx="3.5" fill="rgba(255,255,255,0.92)" />
          <rect x="35" y="17" width="13" height="13" rx="3.5" fill="rgba(255,255,255,0.6)" />
          <rect x="16" y="34" width="13" height="13" rx="3.5" fill="rgba(255,255,255,0.6)" />
          <rect x="35" y="34" width="13" height="13" rx="3.5" fill="rgba(255,255,255,0.92)" />
          <circle cx="32" cy="32" r="5.5" fill="#FFD60A" stroke="#5E5CE6" strokeWidth="2" />
          <rect x="4" y="4" width="56" height="56" rx="14" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" fill="none" />
        </svg>
      );

    case 'experience':
      return (
        <svg {...commonProps}>
          <defs>
            <linearGradient id="exp-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF9F0A" />
              <stop offset="100%" stopColor="#FF5E3A" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#exp-bg)" />
          <rect x="15" y="22" width="34" height="24" rx="5" fill="rgba(255,255,255,0.92)" />
          <path d="M25 22v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" stroke="rgba(255,255,255,0.95)" strokeWidth="3" fill="none" />
          <path d="M15 32h34" stroke="#FF7B29" strokeWidth="2.5" opacity="0.55" />
          <rect x="29" y="29" width="6" height="6" rx="1.5" fill="#FF6B2B" />
          <rect x="4" y="4" width="56" height="56" rx="14" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" fill="none" />
        </svg>
      );

    case 'resume':
      return (
        <svg {...commonProps}>
          <defs>
            <linearGradient id="res-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="100%" stopColor="#DCE4F0" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#res-bg)" />
          <rect x="17" y="13" width="30" height="38" rx="3.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="22" y="19" width="12" height="3.5" rx="1.75" fill="#FF3B30" />
          <rect x="22" y="26" width="20" height="2.5" rx="1.25" fill="#64748B" opacity="0.6" />
          <rect x="22" y="31.5" width="20" height="2.5" rx="1.25" fill="#64748B" opacity="0.45" />
          <rect x="22" y="37" width="15" height="2.5" rx="1.25" fill="#64748B" opacity="0.45" />
          <rect x="22" y="43" width="18" height="3" rx="1.5" fill="#0A84FF" opacity="0.7" />
          <rect x="4" y="4" width="56" height="56" rx="14" stroke="rgba(255,255,255,0.8)" strokeWidth="1.2" fill="none" />
        </svg>
      );

    case 'terminal':
      return (
        <svg {...commonProps}>
          <defs>
            <linearGradient id="term-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2C303A" />
              <stop offset="100%" stopColor="#121419" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#term-bg)" />
          <path d="M18 24l9 7-9 7" stroke="#30D158" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="31" y="36" width="14" height="3.8" rx="1.9" fill="#E2E8F0" />
          <rect x="4" y="4" width="56" height="56" rx="14" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" fill="none" />
        </svg>
      );

    case 'safari':
      return (
        <svg {...commonProps}>
          <defs>
            <linearGradient id="saf-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
            <linearGradient id="saf-dial" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5AC8FA" />
              <stop offset="100%" stopColor="#007AFF" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#saf-bg)" />
          <circle cx="32" cy="32" r="21" fill="url(#saf-dial)" />
          <circle cx="32" cy="32" r="18.5" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" strokeDasharray="2 3.5" fill="none" />
          <polygon points="32,32 42,20 35,35" fill="#FF3B30" />
          <polygon points="32,32 22,44 29,29" fill="#FFFFFF" />
          <circle cx="32" cy="32" r="2.2" fill="#E2E8F0" />
          <rect x="4" y="4" width="56" height="56" rx="14" stroke="rgba(255,255,255,0.75)" strokeWidth="1.2" fill="none" />
        </svg>
      );

    case 'mail':
      return (
        <svg {...commonProps}>
          <defs>
            <linearGradient id="mail-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5AC8FA" />
              <stop offset="100%" stopColor="#0A84FF" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#mail-bg)" />
          <rect x="13" y="19" width="38" height="26" rx="4.5" fill="#FFFFFF" />
          <path d="M14.5 20.5L32 34.5l17.5-14" stroke="#0A84FF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="4" y="4" width="56" height="56" rx="14" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" fill="none" />
        </svg>
      );

    case 'settings':
      return (
        <svg {...commonProps}>
          <defs>
            <linearGradient id="set-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9EA4B0" />
              <stop offset="100%" stopColor="#5C6270" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#set-bg)" />
          <circle cx="32" cy="32" r="15" stroke="rgba(255,255,255,0.9)" strokeWidth="4.5" strokeDasharray="5.5 3.8" fill="none" />
          <circle cx="32" cy="32" r="9" fill="#3A3F4B" stroke="rgba(255,255,255,0.85)" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="3.5" fill="rgba(255,255,255,0.9)" />
          <rect x="4" y="4" width="56" height="56" rx="14" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" fill="none" />
        </svg>
      );

    case 'trash':
      return (
        <svg {...commonProps}>
          <defs>
            <linearGradient id="trash-body" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(226,232,240,0.92)" />
              <stop offset="50%" stopColor="rgba(248,250,252,0.98)" />
              <stop offset="100%" stopColor="rgba(203,213,225,0.92)" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="52" rx="15" ry="4" fill="rgba(0,0,0,0.22)" />
          {trashHasItems && (
            <g>
              <polygon points="22,19 28,11 36,15 30,22" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
              <polygon points="32,18 39,12 44,19 36,24" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
            </g>
          )}
          <path d="M17 18h30l-3.2 32a3.5 3.5 0 0 1-3.5 3H23.7a3.5 3.5 0 0 1-3.5-3L17 18z" fill="url(#trash-body)" stroke="rgba(255,255,255,0.75)" strokeWidth="1.2" />
          <ellipse cx="32" cy="18" rx="15" ry="3.6" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.1" />
          <path d="M25 25v21M32 25v21M39 25v21" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
        </svg>
      );
  }
};
