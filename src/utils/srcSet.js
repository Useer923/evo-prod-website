// Chaque photo existe en 640 px (« -640.webp ») et en taille d'origine
export const srcSet = (src, width) => `${src.replace(/\.webp$/, '-640.webp')} 640w, ${src} ${width}w`
