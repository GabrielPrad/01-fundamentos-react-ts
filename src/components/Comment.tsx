import styles from './Comment.module.css'
import { Trash, ThumbsUp } from '@phosphor-icons/react'
import { Avatar } from "./Avatar";
import { useState } from 'react';

interface CommentProps {
  content: string;
  deleteComment: (comment: string) => void;
}

export function Comment ({ content, deleteComment }: CommentProps) {
  const [likeCount, setLikeCount] = useState(0)

  // function handleDeleteComment() {
  //   deleteComment(content)
  // }

  function handleLikeComment() {
    setLikeCount((state) => {
      return state + 1
    })
  }

  return (
    <div className={styles.comment}>
      <Avatar hasBorder={false} src='https://github.com/github.png' />

      <div className={styles.commentBox}>
        <div className={styles.contentComment}>
          <header>
            <div className={styles.authorAndTime}>
              <strong>GitHub</strong>
              <time title='27 de Novembro às 13:38' dateTime="2025-11-27 13:37:40">Cerca de 1h atrás</time>
            </div>

            {/* <button onClick={handleDeleteComment} title='Deletar comentário'>
              <Trash size={24} />
            </button> */}
          </header>

          <p> {content}</p>
        </div>
        <footer >
          <button onClick={handleLikeComment}>
            <ThumbsUp size={20} />
            Aplaudir <span>{likeCount}</span>
          </button>
        </footer>
      </div>
    </div>
  )
}