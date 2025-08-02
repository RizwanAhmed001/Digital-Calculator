import Item from "./Item";
import "./Items.css"
function Items({data, handleClick}){
  return(
    <>
    <div className="items">
        {
          data.map((item) => {
            return <Item handleClick={handleClick} key={item} data={item}/>
          })
        }
    </div>
    </>
  )
}
export default Items;