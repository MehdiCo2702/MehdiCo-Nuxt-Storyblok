<template>
  <span class="mc-mark" aria-hidden="true">
    <img src="/mehdico-mc.webp" alt="" width="1600" height="1600" decoding="async" />
  </span>
</template>

<style scoped>
.mc-mark {
  display: inline-block;
  position: relative;
  flex-shrink: 0;
  overflow: hidden;
}
.mc-mark img {
  position: absolute;
  max-width: none;
  width: 126%;
  height: auto;
  left: -14%;
  top: -24%;
}
footer .mc-mark {
  width: 9rem;
  height: 7rem;
}
.logo-container .mc-mark {
  width: 4.5rem;
  height: 3.5rem;
}
@media (min-width: 640px) {
  .logo-container .mc-mark {
    width: 5.625rem;
    height: 4.375rem;
  }
}
</style>
