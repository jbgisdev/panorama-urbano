// expandStore.js
export const expandWidgets = [];

export const registerExpand = (expand, reactiveUtils) => {
  expandWidgets.push(expand);

  // Usar reactiveUtils.watch para observar cambios en "expanded"
  reactiveUtils.watch(
    () => expand.expanded, // Observar la propiedad "expanded"
    (expanded) => {
      if (expanded) {
        closeOtherExpands(expand);
      }
    }
  );
};

export const closeOtherExpands = (currentExpand) => {
  expandWidgets.forEach((expand) => {
    if (expand !== currentExpand && expand.expanded) {
      expand.collapse();
    }
  });
};

export const closeAllExpands = () => {
  expandWidgets.forEach((expand) => {
    if (expand.expanded) {
      expand.collapse();
    }
  });
};
