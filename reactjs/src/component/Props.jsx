const Props = ({users,data})=>{
    // console.log(obj)
    console.log(data)
    return(
        <div>
        {/* <h1>This is props component to pass different data</h1>
        <h2>{num1}</h2> */}
        {/* <h2>{obj.arr}</h2> */}
        {/* {
            obj.arr.map((ele,ind)=>{
                return(
                    <div key={ind}>
                    <h1>{ele*ele}</h1>
                    </div>
                )
            })
        } */}
        {/* <h1>{user.username} {user.password}</h1> */}
        {
            users.map((ele)=>{
                return(
                    <div key={ele.id}>
                        <h1>{ele.name}: {ele.age}</h1>
                        </div>
                )
            })
        }
        </div>
    )
}
export default Props