import "./Input.css"
function Input({value}){
  return(
    <>
      <input value={value} type="text" className="input" readOnly />
    </>
  )
}
export default Input;