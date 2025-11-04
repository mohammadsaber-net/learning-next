export const metadata={
    title:"articles page"
}
export default function layout({children}) {
  return (
    <div>
        <h1>layout</h1>
        <div style={{
            marginTop:"10px",
            backgroundColor:"red",
            padding:"10px"
        }}>
            {children}
        </div>
    </div>
  )
}
