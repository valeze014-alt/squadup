export function navigateToTab(navigation: any, tabName: string) {
  // Walk up parent navigators until we find one whose routes include tabName
  let nav = navigation;

  while (nav) {
    const state = nav.getState?.();
    const routeNames: string[] | undefined = state?.routeNames;

    if (routeNames && routeNames.includes(tabName)) {
      nav.navigate(tabName);
      return true;
    }

    nav = nav.getParent?.();
  }

  return false;
}
