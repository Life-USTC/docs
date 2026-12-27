const screenshots = document.querySelectorAll('article img[src*="assets/screens/"]')

if (screenshots.length && window.HTMLDialogElement) {
  const viewer = document.createElement("dialog")
  viewer.className = "shot-viewer"
  const close = document.createElement("button")
  close.textContent = "关闭"
  const full = new Image()
  viewer.append(close, full)
  viewer.addEventListener("click", () => viewer.close())
  document.body.append(viewer)

  for (const image of screenshots) {
    const button = document.createElement("button")
    button.className = "guide-shot"
    button.setAttribute("aria-label", "放大查看" + image.alt)
    button.setAttribute("aria-haspopup", "dialog")
    button.addEventListener("click", () => {
      full.src = image.src
      full.alt = image.alt
      viewer.setAttribute("aria-label", image.alt)
      viewer.showModal()
      viewer.scrollTo(0, 0)
    })
    image.replaceWith(button)
    button.append(image)
  }
}
