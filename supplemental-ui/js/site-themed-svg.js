import { upgradeThemedSvgImages } from "./themed-svg-element.js"

const upgrade = () =>
  upgradeThemedSvgImages(document, {
    selector: ".imageblock.themed-svg img",
  })

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", upgrade, { once: true })
} else {
  upgrade()
}
