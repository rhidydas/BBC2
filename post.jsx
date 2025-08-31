import { useState,useEffect } from "react";

export default function Post(){
  const [posts,setPosts]=useState([]);
  const [title,setTitle]=useState("");
  const [content,setContent]=useState("");
  const [userCategory,setUserCategory]=useState("");

  useEffect(()=>{
    const token=localStorage.getItem("token");
    if(!token) return;
    fetch("http://localhost:5002/api/users/me",{ headers:{Authorization:`Bearer ${token}`}})
      .then(res=>res.json())
      .then(data=>setUserCategory(data.category));
  },[]);

  useEffect(()=>{
    fetch("http://localhost:5000/api/posts")
      .then(res=>res.json())
      .then(data=>setPosts(data));
  },[]);

  const handleSubmit=async e=>{
    e.preventDefault();
    const token=localStorage.getItem("token");
    if(userCategory!=="Five Star Michelin"){ alert("Only Five Star Michelin users can post!"); return;}
    const res=await fetch("http://localhost:5002/api/posts",{
      method:"POST",
      headers:{ "Content-Type":"application/json", Authorization:`Bearer ${token}` },
      body:JSON.stringify({title,content})
    });
    const data=await res.json();
    alert(data.message || "Post created!");
    setTitle(""); setContent("");
  }

  return(
    <div>
      <h2>Weekly Challenge Posts</h2>
      {userCategory==="Five Star Michelin" &&
        <form onSubmit={handleSubmit}>
          <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} /><br/>
          <textarea placeholder="Content" value={content} onChange={e=>setContent(e.target.value)} rows={4} cols={40}/><br/>
          <button type="submit">Post</button>
        </form>
      }
      <h3>All Posts:</h3>
      {posts.map(p=>(
        <div key={p._id} style={{border:"1px solid black", margin:"5px", padding:"5px"}}>
          <h4>{p.title}</h4>
          <p>{p.content}</p>
          <small>By: {p.userName}</small>
        </div>
      ))}
    </div>
  )
}
