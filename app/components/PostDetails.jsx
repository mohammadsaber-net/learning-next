export default async function PostDetails({postId}) {
    const post=await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`,{
        
    }).then(po=>po.json())
  return (
    <div>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
    </div>
  )
}
