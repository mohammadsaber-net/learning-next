export default function loading() {
  return (
    <div style={{
        height:"100vh",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        gap:"10px"
    }}>
      Loading...<span className="loader"></span>
    </div>
  )
}
