// "use client";
//
// import type { FC } from "react";
// import {
//   Locales,
//   getHTMLTextDir,
//   getLocaleName,
//   getLocalizedUrl,
// } from "intlayer";
// import { useLocale } from "next-intlayer";
// import Link from "next/link";
//
// export const LocaleSwitcher: FC = () => {
//   const { locale, pathWithoutLocale, availableLocales, setLocale } =
//     useLocale();
//
//   return (
//     <div>
//       <button popoverTarget="localePopover">{getLocaleName(locale)}</button>
//       <div id="localePopover" popover="auto">
//         {availableLocales.map((localeItem) => (
//           <Link
//             href={getLocalizedUrl(pathWithoutLocale, localeItem)}
//             key={localeItem}
//             aria-current={locale === localeItem ? "page" : undefined}
//             onClick={() => setLocale(localeItem)}
//             replace // Будет гарантировать, что кнопка "назад" в браузере перенаправит на предыдущую страницу
//           >
//             <span>
//               {/* Локаль - например, FR */}
//               {localeItem}
//             </span>
//             <span>
//               {/* Язык на его собственной локали - например, Français */}
//               {getLocaleName(localeItem, locale)}
//             </span>
//             <span dir={getHTMLTextDir(localeItem)} lang={localeItem}>
//               {/* Язык на текущей локали - например, Francés при установленной локали Locales.SPANISH */}
//               {getLocaleName(localeItem)}
//             </span>
//             <span dir="ltr" lang={Locales.ENGLISH}>
//               {/* Язык на английском - например, French */}
//               {getLocaleName(localeItem, Locales.ENGLISH)}
//             </span>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// };