export const getPages = (locale: string) => {
  return locale === "de"
    ? ["/ueber", "/produkte", "/produkte/software", "/services"]
    : ["/about", "/products", "/products/software", "/services"];
};

export const isValidPage = (path: string, locale: string) => {
  return getPages(locale).includes(path);
};

export const normalizeSlugs = (slugs: string | string[]) => {
  if (slugs === "/") {
    return slugs;
  }

  return "/" + (Array.isArray(slugs) ? slugs : [slugs]).join("/");
};
