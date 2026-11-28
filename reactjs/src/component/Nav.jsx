const Nav = (props)=>{
    console.log(props)
    return(
        <div>
            <h1>This is Nav Component</h1>
            <h2>{props.name} {props.data}</h2>
        </div>
    )
}
export default Nav