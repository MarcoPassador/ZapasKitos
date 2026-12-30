window.addEventListener("pagereveal", ({ viewTransition }) => {
  const anterior = window.navigation?.activation?.from?.url;
  const esV1 = (url) => new URL(url).pathname.includes("/v1/");

  if (viewTransition && (!anterior || esV1(anterior) === esV1(location.href))) {
    viewTransition.ready.catch(() => {});
    viewTransition.skipTransition();
  }
});
