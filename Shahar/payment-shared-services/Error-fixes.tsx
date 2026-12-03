if (changes['multiLevelGridData'] && this.multiLevelGridData) {
  const prev = changes['multiLevelGridData'].previousValue;
  const curr = changes['multiLevelGridData'].currentValue;
  if (curr && curr !== prev) {
    const isAppend =
      Array.isArray(prev) &&
      prev.length > 0 &&
      curr.length > prev.length &&
      curr[0] === prev[0];

    if (!isAppend) {
      this.currentPage = 1;
    }
    this.isLoading = true;
    this.loadError = false;
    this.handleResponse(this.mapApiResponse(curr));
    this.syncColumns();
  }
}
