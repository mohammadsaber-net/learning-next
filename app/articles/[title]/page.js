
export default async function TitlePage({ params }) {
    const {title}=await params
  return (
    <div>
      <h1>
        details of articles
      </h1>
      <h2>{title}</h2>
    </div>
  )
}
