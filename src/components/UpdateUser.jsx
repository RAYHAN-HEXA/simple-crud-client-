import React from 'react';
import { useLoaderData } from 'react-router'; 

const UpdateUser = () => {
    const user = useLoaderData();
    console.log(user)
const handleUpdateUser = e =>{
   e.preventDefault();
   const name = e.target.name.value;
   const email = e.target.email.value;
   const updatedUser = {name,email};
   console.log(updatedUser);
//    send  data to the server 
fetch(`http://localhost:3000/users/${user._id}`,{
    method : 'PATCH',
    headers: {
    'content-type' : 'application/json'   
    },
    body : JSON.stringify(updatedUser)
    }

)
.then(res => res.json())
.then(data =>{
    // console.log('after update', data)
    if(data.modifiedCount ){
        alert('user updated successfully');
    }


})
}
    return (

       <div>
        <h1>Update user details</h1>
<form onSubmit={handleUpdateUser} >
    <input type="text" name="name" defaultValue={user.name} />
    <input type="email" name="email" defaultValue={user.email} />
    <button type="submit">Update User</button>
</form>
       </div>
    );
};

export default UpdateUser;