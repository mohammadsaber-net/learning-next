import Link from "next/link"
import Todo from "../components/todo"
export const metadata={
    title:"posts page"
}
export default async function PostsPage() {
  const posts=await fetch('https://jsonplaceholder.typicode.com/posts',{
    next:{
      revalidate:120
    }
  })
      .then(response => response.json())
      const post=posts.map((po)=>(
        <Link href={`/posts/${po.id}`} key={po.id} style={{
          width:"70%",
          margin:"auto",
          marginBottom:"10px",
          display:"flex",
          flexDirection:"column",
          borderRadius:"20px",
          padding:"15px",
          gap:"10px",
          backgroundColor:"red",
          cursor:"pointer"
        }}>
          <h2>{po.title}</h2>
          <p>{po.body}</p>
        </Link>
      ))
  return(
    <div>
        <h1 style={{
          textAlign:"start",
          marginBottom:"20px",
          paddingBottom:"20px",
          borderBottom:"solid 2px #eee"
        }}>posts page</h1>
        <div>
          
          {post}
        </div>
    </div>
  )
}
