import { defineStore } from "pinia"

export interface NavigationMenuState {
  isOpen: boolean
  animationType: "push" | "overlay" | "reveal"
  orientation: "vertical" | "horizontal"
  side: "left" | "right" // <-- New
}

export const useNavigationMenuStore = defineStore("navigationMenuStore", {
  state: (): NavigationMenuState => ({
    isOpen: false,
    animationType: "push",
    orientation: "vertical",
    side: "left", // <-- New
  }),
  actions: {
    toggleMenu() {
      this.isOpen = !this.isOpen
    },
    closeMenu() {
      this.isOpen = false
    },
    setAnimationType(type: "push" | "overlay" | "reveal") {
      this.animationType = type
    },
    setOrientation(orientation: "vertical" | "horizontal") {
      this.orientation = orientation
    },
    setSide(side: "left" | "right") { // <-- New
      this.side = side
    },
  },
})

