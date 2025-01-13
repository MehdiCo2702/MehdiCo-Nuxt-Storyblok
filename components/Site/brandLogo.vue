<template>
  <div class="brand-logo group">
    <div class="logo-container">
      <IconsMehdiCoHeart class="icon-shake w-12 h-12" /> 
      <span class="brand-text">
        MehdiCo
      </span>
    </div>
    <div class="logo-glow group-hover:opacity-100"></div>
  </div>
</template>

<style lang="scss" scoped>
.brand-logo {
  position: relative;
  padding: 0.75rem 1.5rem;
  border-radius: 1rem;
  cursor: pointer;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);

  &:hover {
    transform: scale(1.05);

    .icon-shake {
      animation: none;
    }
  }

  &:active {
    transform: scale(0.95);
  }
}

.logo-container {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.logo-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, rgba(59, 130, 246, 0.15), transparent 70%);
  border-radius: inherit;
  opacity: 0;
  transition: all 0.3s ease;
  z-index: 1;
  transform: scale(1.1);
}

@keyframes shake {
  0%, 100% {
    transform: rotate(0deg);
  }
  25% {
    transform: rotate(-10deg);
  }
  75% {
    transform: rotate(10deg);
  }
}

// Idle animation
.icon-shake {
  animation: gentle-bounce 3s ease-in-out infinite;
}

@keyframes gentle-bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-3px);
  }
}
</style>