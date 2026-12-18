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
  width: 210%;
  height: auto;
  left: -57%;
  top: -18%;
}
footer .mc-mark {
  width: 9rem;
  height: 7rem;
}
footer .mc-mark img {
  width: 126%;
  left: -14%;
  top: -24%;
}
</style>
