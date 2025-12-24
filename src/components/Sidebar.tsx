import styles from './Sidebar.module.css'
import { PencilLine } from '@phosphor-icons/react'
import { Avatar } from "./Avatar";


export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <img className={styles.cover} 
      src="https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=40&w=500&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
      <div className={styles.profile}>
        <Avatar hasBorder src="https://github.com/GabrielPrad.png" />

        <strong>Gabriel Prado</strong>
        <span>Jr. Full Stack Dev.</span>
      </div>

      <footer>
        <a href="#">
          <PencilLine size={20} />
           Edit profile
        </a>
      </footer>
    </aside>
  );
}
