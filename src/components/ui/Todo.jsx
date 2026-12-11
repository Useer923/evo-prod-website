import styles from '../../pages/Pages.module.css'

// Champs à remplir avant la mise en ligne (chercher « À compléter » dans le projet)
function Todo({ children }) {
  return <mark className={styles.todo}>[À compléter : {children}]</mark>
}

export default Todo
