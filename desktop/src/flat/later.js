/* A sheet that is drawn when somebody looks at it, and then forgotten again: there may be hundreds of them */
export const later = draw => {
  let size = null;
  const sheet = () => {
    const c = draw();
    size ||= { width: c.width, height: c.height, dark: c.dark };
    return c;
  };
  return {
    get width() {
      return size?.width ?? sheet().width;
    },
    get height() {
      return size?.height ?? sheet().height;
    },
    get dark() {
      return size ? size.dark : sheet().dark;
    },
    get px() {
      return sheet().px;
    },
    toDataURL() {
      return this;
    },
  };
};
