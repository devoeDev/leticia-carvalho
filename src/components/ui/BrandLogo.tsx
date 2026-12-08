import { SITE_CONTENT } from '@/data/siteContent';

interface BrandLogoProps {
  /** 'header' exibe os dois primeiros nomes ("Dra. Maria Letícia"); 'footer' exibe o nome completo oficial */
  variant?: 'header' | 'footer';
  className?: string;
}

export function BrandLogo({ variant = 'header', className = '' }: BrandLogoProps) {
  const isFooter = variant === 'footer';

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-4 select-none ${className}`}>
      {/* Monograma Arquitetônico ML calibrado (Champagne + Ivory) */}
      <div className="relative flex items-center justify-center shrink-0">
        <svg
          width={isFooter ? 40 : 32}
          height={isFooter ? 44 : 36}
          viewBox="0 0 40 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="sm:w-[36px] sm:h-[40px] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        >
          {/* Arco arquitetônico externo em dourado champagne */}
          <path
            d="M4.5 20C4.5 10.4 11.4 3.5 20 3.5C28.6 3.5 35.5 10.4 35.5 20V39.5H4.5V20Z"
            stroke="#C8B28E"
            strokeWidth="0.85"
            strokeOpacity="0.6"
            className="transition-opacity duration-500 group-hover:stroke-opacity-95"
          />

          {/* Linha interna de precisão */}
          <path
            d="M7 20.2C7 12 12.8 6 20 6C27.2 6 33 12 33 20.2V37H7V20.2Z"
            stroke="#F5F6F8"
            strokeWidth="0.5"
            strokeOpacity="0.14"
          />

          {/* Letra M editorial em branco suave (#F5F6F8) */}
          <path
            d="M11 31.5V16L18.5 24.5L26 16V31.5"
            stroke="#F5F6F8"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Letra L deslocada harmonicamente à direita em dourado champagne (#C8B28E) */}
          <path
            d="M21.5 18.5V32.5H30"
            stroke="#C8B28E"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Divisor vertical hairline */}
      <span
        aria-hidden="true"
        className={`${
          isFooter ? 'h-9' : 'h-6 sm:h-7'
        } w-[1px] bg-champagne/30 group-hover:bg-champagne/65 transition-colors duration-500 shrink-0`}
      />

      {/* Wordmark Tipográfico Editorial — mesma linha e mesmo tamanho de fonte para alinhamento óptico perfeito */}
      <div className="flex flex-col justify-center">
        <p
          className={`font-serif font-normal leading-none tracking-[0.015em] whitespace-nowrap ${
            isFooter
              ? 'text-2xl sm:text-[2.1rem]'
              : 'text-[1.15rem] min-[380px]:text-[1.28rem] sm:text-[1.42rem]'
          }`}
        >
          <span className="italic text-champagne font-normal">Dra.</span>{' '}
          <span className="text-ivory font-normal">
            {isFooter
              ? SITE_CONTENT.doctor.shortName
              : SITE_CONTENT.doctor.brandFirstNames}
          </span>
        </p>

        <span
          className={`uppercase text-slatex/90 whitespace-nowrap leading-none ${
            isFooter
              ? 'text-[10px] tracking-[0.22em] mt-2'
              : 'text-[8px] min-[380px]:text-[8.5px] sm:text-[9px] tracking-[0.18em] sm:tracking-[0.22em] mt-1.5'
          }`}
        >
          {SITE_CONTENT.doctor.role} • {SITE_CONTENT.doctor.crm}
        </span>
      </div>
    </div>
  );
}
