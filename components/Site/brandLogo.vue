<template>
  <div class="brand-logo group">
    <div class="logo-container">
      <IconsMehdiCoHeart class="icon-shake w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12" /> 
      <span class="brand-text">
        MehdiCo
      </span>
    </div>
    <div class="logo-glow group-hover:opacity-100"></div>
  </div>
</template>

<style lang="scss" scoped>
.brand-logo {
  @apply relative cursor-pointer transition-transform duration-300 ease-in-out;
  border-radius: 1rem;
  padding: 0.5rem 1rem;
  @media (min-width: 640px) {
    padding: 0.75rem 1.5rem;
  }
  @media (min-width: 1024px) {
    padding: 1rem 2rem;
  }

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

.brand-text {
  @apply text-2xl sm:text-3xl lg:text-4xl font-extrabold text-info bg-info bg-clip-text text-transparent;
  -webkit-background-clip: text;
  background-clip: text;
  letter-spacing: -0.025em;
}

.logo-container {
  @apply relative z-10 flex items-center;
  gap: 0.5rem;
  @media (min-width: 640px) {
    gap: 0.75rem;
  }
  @media (min-width: 1024px) {
    gap: 1rem;
  }
}

.logo-glow {
  @apply absolute inset-0 transition-all duration-300 ease-linear;
  background: radial-gradient(circle at center, rgba(59, 130, 246, 0.15), transparent 70%);
  border-radius: inherit;
  opacity: 0;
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
  @apply animate-bounce;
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