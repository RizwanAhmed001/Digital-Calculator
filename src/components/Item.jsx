import "./Item.css"
function Item({data, handleClick}){
  return(
    <>
    <button onClick={(event) => handleClick(event)} className="item">{data}</button>
    </>
  )
}
export default Item;