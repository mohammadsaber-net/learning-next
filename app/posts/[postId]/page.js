import PostDetails from "@/app/components/PostDetails"
import { Suspense } from "react"
import "../../globals.css"
export default async function page({params}) {
    const {postId}=await params
    const loading=<span className="loader">loading</span>
  return (
    <div>
      <h2>post details</h2>
      <Suspense fallback={loading}>
        <PostDetails postId={postId}/>
      </Suspense>
    </div>
  )
}
