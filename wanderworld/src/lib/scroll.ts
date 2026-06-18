/**
 * Smoothly scrolls to a section on the page by its ID.
 * Accounts for the fixed navbar height.
 */
export function scrollToSection(id: string) {
  const element = document.getElementById(id)
  if (element) {
    const navbarHeight = 80 // approximate fixed navbar height
    const elementPosition = element.getBoundingClientRect().top + window.scrollY
    window.scrollTo({
      top: elementPosition - navbarHeight,
      behavior: 'smooth',
    })
  }
}
