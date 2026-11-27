// Plus d'apparition au défilement (astuce ui-tips « défilement natif ») : simple conteneur, gardé pour ne pas toucher les pages
// eslint-disable-next-line no-unused-vars
function Reveal({ children, delay, y, as: Tag = 'div', ...props }) {
  return <Tag {...props}>{children}</Tag>
}

export default Reveal
