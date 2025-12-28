import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { Post, PostType } from ".//components/Post"

import styles from './App.module.css'

import './global.css' ;

const posts = [
  {
    id: 1,
    author: {
      avatarUrl: 'https://github.com/GabrielPrad.png',
      name: 'Gabriel Prado',
      role: 'Jr. Full Stack Developer'
    },
    content:  [
        { id: 1.1, type: 'paragraph', content: 'Conteúdo aleatório para o post 👍',},
        { id: 1.2, type: 'paragraph', content: 'Mais um conteúdo aleatório para o post 👍',},
        { id: 1.3, type: 'paragraph', content: 'Conteúdo aleatório para o post com um link 👍',},
        { id: 1.4, type: 'link', content: '#coding4ever👍',}
    ],
    publishedAt: new Date('2022-05-04 20:00:00')
  },
    {
    id: 2,
    author: {
      avatarUrl: 'https://github.com/github.png',
      name: 'Gut Hib',
      role: 'Vibe Coder'
    },
    content:  [
        { type: 'paragraph', content: 'Conteúdo nem tão aleatório assim 😒',},
        { type: 'paragraph', content: 'Mais um conteúdo aleatório para o post 👍',},
        { type: 'paragraph', content: 'Conteúdo aleatório para o post com um link',},
        { type: 'link', content: '#nocode4life👍',}
    ],
    publishedAt: new Date('2022-05-04 20:00:00')
  },
]

// Componentes em react são funções que retornam HTML
export function App() {
  return (
    <div>
      <Header />
      
      <div className={styles.wrapper}>
        <Sidebar />
      <main>
        {posts.map(post => {
          return (<Post 
            key={post.id}
            author={post.author}
            content={post.content}
            publishedAt={post.publishedAt}
          />)  
        })}
      </main>
      </div>
    </div>
    
  )
}

// Default export => export default App

      // <Post author="Gabriel Prado" 
      // content="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Velit quos ab corporis, voluptates eveniet maiores neque natus consequatur possimus corrupti nobis officia obcaecati ipsum tenetur vel ullam deserunt eius consequuntur?" 
      // />
      // <Post author="Outro autor"
      // content="Outro conteúdo!" 
      // />

