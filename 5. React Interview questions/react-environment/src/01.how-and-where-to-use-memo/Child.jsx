const Child = ({data}) =>{
    console.log("Child render Ho raha hai")
    return(
        <div>
          <p>{data.name}</p>
        </div>
    )
}
export default Child;