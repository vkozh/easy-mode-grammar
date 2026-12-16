// Start-up: wait for saved progress, then run every module.
ST.boot().finally(() => {
  BOOT.forEach((f) => {
    try {
      f();
    } catch (e) {
      console.error(e);
    }
  });
  document.documentElement.classList.add('ready');
});
