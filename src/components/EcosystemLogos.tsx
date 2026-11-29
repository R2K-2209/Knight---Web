import { useId } from "react";

interface EcosystemLogoProps {
  id: string;
  className?: string;
}

/**
 * Crisp inline vector brand marks for every website listed in ECOSYSTEM_ROWS.
 * Zero external network calls so logos always stay sharp offline and behind strict blockers.
 */
export function EcosystemAppLogo({ id, className = "h-5 w-5" }: EcosystemLogoProps) {
  const uid = useId().replace(/:/g, "");

  switch (id) {
    case "eco-google":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
      );

    case "eco-khan":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#14BF96"
            d="M12 2 3.34 7v10L12 22l8.66-5V7L12 2z"
          />
          <circle cx="12" cy="8.5" r="2.1" fill="#0B221D" />
          <path
            fill="#0B221D"
            d="M7.5 11.4c0 2.9 1.9 5.2 4.5 5.6-2.6-.4-4.5-2.7-4.5-5.6zm9 0c0 2.9-1.9 5.2-4.5 5.6-2.6-.4-4.5-2.7-4.5-5.6h9z"
          />
        </svg>
      );

    case "eco-wikipedia":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10.2" fill="#E4E4E7" />
          <path
            fill="#111111"
            d="M5.4 8h2.9v.7c-.5 0-.8.2-.7.6l2 5.7 1.8-4.5-.6-1.5c-.2-.2-.5-.3-.8-.3V8h2.9v.7c-.4 0-.6.2-.5.6l1.9 5.7 2-5.7c.1-.4-.1-.6-.6-.6V8h2.7v.7c-.4.1-.7.3-.9.7l-2.9 7.6h-.8l-1.9-5-2 5h-.8L6.2 9.4C6 9 5.8 8.8 5.4 8.7V8z"
          />
        </svg>
      );

    case "eco-nasa":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#0B3D91" />
          <path
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.25"
            strokeLinecap="round"
            d="M4.2 14.5c4.2-4.6 10.6-6.2 15.8-5.1"
          />
          <path
            fill="#FC3D21"
            d="M3.5 13.8 17.8 6.4l-6.6 11.4-2.1-3.3-5.6-.7z"
          />
          <circle cx="8" cy="7.5" r="0.8" fill="#FFFFFF" />
          <circle cx="16.5" cy="15.5" r="0.8" fill="#FFFFFF" />
          <circle cx="15" cy="11.2" r="0.6" fill="#FFFFFF" />
        </svg>
      );

    case "eco-scratch":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="#FFAB19" />
          <path
            fill="#FFFFFF"
            d="M15.9 9.1c-.4-1.3-1.8-2.2-3.8-2.2-2.2 0-3.8 1.2-3.8 2.9 0 1.6 1.2 2.4 3.5 2.9 1.6.4 2.2.8 2.2 1.5 0 .8-.9 1.3-2.1 1.3-1.4 0-2.4-.6-2.9-1.6l-1.8 1c.7 1.6 2.4 2.5 4.7 2.5 2.5 0 4.3-1.2 4.3-3.2 0-1.6-1.1-2.5-3.6-3-1.6-.4-2.1-.7-2.1-1.4 0-.7.7-1.1 1.6-1.1 1.1 0 1.9.4 2.2 1.2l1.6-.8z"
          />
        </svg>
      );

    case "eco-duolingo":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#58CC02"
            d="M4.5 6.5C4.5 4.2 6.8 3 9 4.5c1 .7 2 1 3 1s2-.3 3-1c2.2-1.5 4.5-.3 4.5 2v6.2c0 4.5-3.4 8-7.5 8s-7.5-3.5-7.5-8V6.5z"
          />
          <circle cx="9" cy="11.2" r="2.7" fill="#FFFFFF" />
          <circle cx="15" cy="11.2" r="2.7" fill="#FFFFFF" />
          <circle cx="9.4" cy="11.2" r="1.25" fill="#1F2937" />
          <circle cx="14.6" cy="11.2" r="1.25" fill="#1F2937" />
          <path fill="#FF9600" d="M10.4 13.7h3.2L12 16.3l-1.6-2.6z" />
        </svg>
      );

    case "eco-youtube":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#FF0033"
            d="M21.8 7.4a2.8 2.8 0 0 0-2-2C18 5 12 5 12 5s-6 0-7.8.4a2.8 2.8 0 0 0-2 2C1.8 9.2 1.8 12 1.8 12s0 2.8.4 4.6a2.8 2.8 0 0 0 2 2c1.8.4 7.8.4 7.8.4s6 0 7.8-.4a2.8 2.8 0 0 0 2-2c.4-1.8.4-4.6.4-4.6s0-2.8-.4-4.6z"
          />
          <path fill="#FFFFFF" d="M10 15V9l5.2 3L10 15z" />
        </svg>
      );

    case "eco-netflix":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="2.5" width="18" height="19" rx="4" fill="#18181B" />
          <path fill="#B1060F" d="M7 5h3v14H7zM14 5h3v14h-3z" />
          <path fill="#E50914" d="M7 5h3l7 14h-3L7 5z" />
        </svg>
      );

    case "eco-roblox":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#FFFFFF"
            d="M6.4 3.2 20.8 6.8l-3.6 14L2.8 17.2 6.4 3.2zm4.6 7-.9 3.6 3.6.9.9-3.6-3.6-.9z"
          />
        </svg>
      );

    case "eco-discord":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#5865F2"
            d="M19.8 6.1A15.8 15.8 0 0 0 15.9 4.9c-.2.3-.4.7-.5 1a14.6 14.6 0 0 0-6.8 0c-.1-.3-.3-.7-.5-1a15.8 15.8 0 0 0-3.9 1.2C1.7 9.8 1 13.4 1.3 17a16 16 0 0 0 4.8 2.4c.4-.5.7-1.1 1-1.7-.6-.2-1.1-.5-1.6-.8.1-.1.3-.2.4-.3 3.1 1.4 6.5 1.4 9.6 0 .1.1.3.2.4.3-.5.3-1 .6-1.6.8.3.6.6 1.2 1 1.7a16 16 0 0 0 4.8-2.4c.4-4.1-.7-7.7-2.9-10.9z"
          />
          <circle cx="9.1" cy="13.1" r="1.4" fill="#FFFFFF" />
          <circle cx="14.9" cy="13.1" r="1.4" fill="#FFFFFF" />
        </svg>
      );

    case "eco-whatsapp":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#25D366"
            d="M12 2.4a9.5 9.5 0 0 0-8.2 14.3L2.6 21.4l4.8-1.2A9.5 9.5 0 1 0 12 2.4z"
          />
          <path
            fill="#FFFFFF"
            d="M16.6 14.3c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1a6.9 6.9 0 0 1-3.2-2.8c-.2-.4.2-.3.7-1.2.1-.2 0-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.5-.3z"
          />
        </svg>
      );

    case "eco-spotify":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#1DB954" />
          <path
            fill="none"
            stroke="#0D1610"
            strokeWidth="1.9"
            strokeLinecap="round"
            d="M7.2 9.4c3.4-.9 7.2-.6 10.1 1M7.9 12.6c2.8-.7 5.9-.5 8.3.8M8.7 15.6c2.1-.5 4.4-.3 6.2.6"
          />
        </svg>
      );

    case "eco-codeorg":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.2" y="2.2" width="9.2" height="9.2" rx="1.8" fill="#00ADBC" />
          <rect x="12.6" y="2.2" width="9.2" height="9.2" rx="1.8" fill="#00ADBC" />
          <rect x="2.2" y="12.6" width="9.2" height="9.2" rx="1.8" fill="#00ADBC" />
          <rect x="12.6" y="12.6" width="9.2" height="9.2" rx="1.8" fill="#00ADBC" />
          <text x="6.8" y="9.2" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="800" fontFamily="sans-serif">
            C
          </text>
          <text x="17.2" y="9.2" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="800" fontFamily="sans-serif">
            O
          </text>
          <text x="6.8" y="19.5" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="800" fontFamily="sans-serif">
            D
          </text>
          <text x="17.2" y="19.5" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="800" fontFamily="sans-serif">
            E
          </text>
        </svg>
      );

    case "eco-natgeo":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="6.2"
            y="2.6"
            width="11.6"
            height="18.8"
            fill="none"
            stroke="#FFCC00"
            strokeWidth="3.2"
          />
        </svg>
      );

    case "eco-instagram": {
      const gradId = `ig-${uid}`;
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FD5949" />
              <stop offset="45%" stopColor="#D6249F" />
              <stop offset="100%" stopColor="#285AEB" />
            </linearGradient>
          </defs>
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill={`url(#${gradId})`} />
          <rect
            x="6.2"
            y="6.2"
            width="11.6"
            height="11.6"
            rx="3.4"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.7"
          />
          <circle cx="12" cy="12" r="2.8" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
          <circle cx="15.7" cy="8.3" r="1" fill="#FFFFFF" />
        </svg>
      );
    }

    case "eco-tiktok":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#25F4EE"
            d="M15.8 3.2c.6 1.9 2.1 3.3 4 3.6v2.8a7 7 0 0 1-4-1.3v6.2a5.5 5.5 0 1 1-5.5-5.5c.4 0 .8 0 1.2.1v2.9a2.7 2.7 0 1 0 1.5 2.4V3.2h2.8z"
            transform="translate(-0.7, -0.5)"
          />
          <path
            fill="#FE2C55"
            d="M15.8 3.2c.6 1.9 2.1 3.3 4 3.6v2.8a7 7 0 0 1-4-1.3v6.2a5.5 5.5 0 1 1-5.5-5.5c.4 0 .8 0 1.2.1v2.9a2.7 2.7 0 1 0 1.5 2.4V3.2h2.8z"
            transform="translate(0.7, 0.5)"
          />
          <path
            fill="#FFFFFF"
            d="M15.8 3.2c.6 1.9 2.1 3.3 4 3.6v2.8a7 7 0 0 1-4-1.3v6.2a5.5 5.5 0 1 1-5.5-5.5c.4 0 .8 0 1.2.1v2.9a2.7 2.7 0 1 0 1.5 2.4V3.2h2.8z"
          />
        </svg>
      );

    case "eco-coursera":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#2638C4" />
          <path
            fill="#FFFFFF"
            d="M10.4 6.5c2.9 0 4.6 1.9 4.6 4.1 0 1.2-.5 2.2-1.1 2.8v2.6h-3.8v-2.1c-.9-.4-1.7-1.1-2.2-2.2l1.6-1.1-.8-1.4 1.7-2.7z"
          />
          <circle cx="12.2" cy="9.6" r="0.8" fill="#2638C4" />
          <path
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            d="M15.5 7.5c1.5 1.2 1.8 3.8.5 5.6"
          />
        </svg>
      );

    case "eco-bing":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#008373" d="M5.5 3.2 9.4 4.6v11l5.5-3.2-2.7-1.2-1.7-4.3 8.1 2.9v4.1L9.5 20l-4-2.2V3.2z" />
          <path fill="#00B894" d="M9.5 20l9.1-6.1v-4.1l-3.7 2.6-5.4 3.2V20z" />
        </svg>
      );

    case "eco-1xbet":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="none" stroke="#FF4228" strokeWidth="1.9" />
          <path
            fill="#FF4228"
            d="M12 6.8c-1.9 2.3-4.2 3.8-4.2 6.1a2.4 2.4 0 0 0 3.7 2l-.8 2.4h2.6l-.8-2.4a2.4 2.4 0 0 0 3.7-2c0-2.3-2.3-3.8-4.2-6.1z"
          />
          <path stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" d="M5 19 19 5" />
        </svg>
      );

    case "eco-vpn":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="#FF4228" strokeWidth="1.7" strokeDasharray="4 2" />
          <ellipse cx="12" cy="12" rx="4.2" ry="9" fill="none" stroke="#FF4228" strokeWidth="1.4" />
          <path stroke="#FF4228" strokeWidth="1.4" d="M3.5 12h17" />
          <path stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" d="M6 18 18 6" />
        </svg>
      );

    case "eco-shortener":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#EE6123" />
          <path
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            d="M10.2 13.8a2.8 2.8 0 0 1 0-4l1.8-1.8a2.8 2.8 0 1 1 4 4l-.9.9M13.8 10.2a2.8 2.8 0 0 1 0 4l-1.8 1.8a2.8 2.8 0 1 1-4-4l.9-.9"
          />
        </svg>
      );

    case "eco-wolfram":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#F96932"
            d="m12 2.4 2 4.3 4.6-1.5-1.4 4.5 4.4 1.8-3.8 2.9 2.3 4.2-4.6-.8-.6 4.7L12 19l-2.9 3.5-.6-4.7-4.6.8 2.3-4.2-3.8-2.9 4.4-1.8L5.4 5.2l4.6 1.5L12 2.4z"
          />
          <circle cx="12" cy="12.2" r="2.7" fill="#FFCE44" />
        </svg>
      );

    case "eco-github":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#F4F4F5"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.4a9.6 9.6 0 0 0-3 18.7c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.1-3.3-1.1-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.1-.2-4.4-1.1-4.4-4.8 0-1.1.4-1.9 1-2.6-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.7 1 1.5 1 2.6 0 3.7-2.3 4.5-4.4 4.8.4.3.7.9.7 1.8v2.6c0 .3.2.6.7.5A9.6 9.6 0 0 0 12 2.4z"
          />
        </svg>
      );

    case "eco-mit":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="5" width="2.7" height="14" fill="#A31F34" />
          <rect x="7" y="5" width="2.7" height="9.2" fill="#A31F34" />
          <rect x="11" y="5" width="2.7" height="14" fill="#A31F34" />
          <rect x="15" y="5" width="2.7" height="2.9" fill="#A31F34" />
          <rect x="15" y="9.2" width="2.7" height="9.8" fill="#A1A1AA" />
          <rect x="19" y="5" width="2.7" height="2.9" fill="#A31F34" />
          <path fill="#A31F34" d="M19 9.2h2.7v2.6H19z" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="#B0F837" strokeWidth="2" />
          <circle cx="12" cy="12" r="3" fill="#B0F837" />
        </svg>
      );
  }
}
