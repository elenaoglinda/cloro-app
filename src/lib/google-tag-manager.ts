// Google Tag Manager container for the marketing site.
// GA4 and any other tags are configured inside the container at tagmanager.google.com,
// not in code. See https://developers.google.com/tag-platform/tag-manager/web
export const GTM_ID = "GTM-MXMVXSKQ";

// Standard GTM head snippet: creates window.dataLayer, pushes gtm.start and loads gtm.js.
export const gtmHeadScript = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;

// Fallback for visitors with JavaScript disabled; goes right after <body>.
export const gtmNoscriptIframe = `<iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
