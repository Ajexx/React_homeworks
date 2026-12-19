import { useEffect, useState } from "react";

export interface UserProps 
{
    id: number;
    name: string;
    email: string;
    address:{
        street: string;
        suite: string;
        city: string;
        zipcode: string;    
        geo:{
            lat: string;
            lng: string;
        }
    }
    phone: string;
    website: string;
    company:{
        name: string;
        catchPhrase: string;
        bs: string;
    }
}

export default function Users() 
{
    const [users,setUsers] = useState<UserProps[]>([]);

    useEffect(() => {
        const fetchUsers = async () => 
        {
            const response = await fetch("https://jsonplaceholder.typicode.com/users")
            const data = await response.json();
            setUsers(data)
        }
        fetchUsers()
    },[])
    console.log(users)

    if(!users)
    {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h1>Users</h1>
            <div>
            {
                users.map((post) => (
                    <div key={post.id}>
                        <h1>{post.name}</h1>
                        <p>Email: {post.email}</p>       
                        <p>Street: {post.address.street}</p>
                        <p>Suite: {post.address.suite}</p>                            
                        <p>City: {post.address.city}</p>
                        <p>Zipcode: {post.address.zipcode}</p>
                        <p>Lat: {post.address.geo.lat}</p>
                        <p>Lng: {post.address.geo.lng}</p>
                        <p>Phone: {post.phone}</p>
                        <p>Website: {post.website}</p>
                        <p>Company name: {post.company.name}</p>
                        <p>Catch phrase: {post.company.catchPhrase}</p>
                        <p>Bs: {post.company.bs}</p>
                    </div>
                ))
            }
            </div>
        </div>
    )
}