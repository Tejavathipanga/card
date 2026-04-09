export default function Home(){
    let person={'name':"sai",'age':20,"salary":2000}
    return(
        <>
         {/* <h3>Person details</h3> */}
        {/* <p>name:{person.name}</p>
        <p>age:{person.age}</p>
        <p>salary:{person.salary}</p> */} 
        <h2>Person details</h2>
        <ul style={{border:'2px solid', width:'200px', padding:"30px"}}>
            <li>Name:{person.name}</li>
            <li>Age:{person.age}</li>
            <li>Salary:{person.salary}</li>
        </ul>
        </>
    )
}