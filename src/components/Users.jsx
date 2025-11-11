import React, { use, useState } from 'react';
import { Link } from 'react-router';



const Users = ({userPromise}) => {
    const initialUsers = use(userPromise)
   
   const [users,setusers] = useState(initialUsers)
    const handleAddUser = e =>{
    e.preventDefault();
        const name = e.target.name.value;
        const  email = e.target.email.value;
        console.log(name,email);
        const newUser = {name,email};
        // save this user data to 
        // the database (vai user )
        fetch('http://localhost:3000/users',{
            method: 'post',
            headers : {
                'content-type':'application/json'
            },
            body:JSON.stringify(newUser)
        })
        .then(res => res.json())
        .then(data => {
            console.log('after saving user',data)
       if(data.insertedId){
        newUser._id = data.insertedId;
        const newUsers = [...users, newUser]
        setusers(newUsers)
       alert('user added successfully');
       e.target.reset();
         }
 
        })
    }
 const handleDeleteUser = (id) =>{
console.log('delete user',id);
fetch (`http://localhost:3000/users/${id}`,{
    method : 'DELETE'
})
.then(res => res.json())
.then(data =>{
    console.log('after delete',data)
  if (data.deletedCount) {

        alert('user deleted successfully');
        const remaining = users.filter(user => user._id!==id);
        setusers(remaining);
    }
})
 }
    return (
        
        <div>
            <h2>User : {users.length}</h2>
          <form onSubmit={handleAddUser} >

<input type="text" name="name" id="" />
<br />
<input type="email" name="email" id="" />
<br />
<input type="submit" value="Add User" />


            </form>  
            <p>...................</p>
            <div>

                {
                    users.map(user => <p key={user._id}  >{user.name}:{user.email}
                    <Link to = {`/users/${user._id}`} >User Details</Link>
                    <Link to={`/update/${user._id}`}>Edit User</Link>
                       <button onClick={ 
                          ()=>  
                    handleDeleteUser(user._id)}>X</button></p>)
                 
                }
            </div>
        </div>
    );
};

export default Users;