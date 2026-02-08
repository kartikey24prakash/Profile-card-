import React from 'react'
import Card from './components/Card'
import './App.css'

const App = () => {
 const arr = [
  {
    id: 1,
    name: "Joule",
    gmail: "Joule@gmail.com",
    card: "https://images.unsplash.com/photo-1603678074485-51208e6f3a67?w=500&auto=format&fit=crop&q=60",
    description: "Frontend Developer",
    likes: '1.2k',
    posts: 120,
    views: '18k'
  },
  {
    id: 2,
    name: "Lucy",
    gmail: "Lucy@gmail.com",
    card: "https://images.unsplash.com/photo-1620111693292-65bc19cc79d2?q=80&w=464&auto=format&fit=crop",
    description: "UI Designer",
    likes: '2.8k',
    posts: 340,
    views: '25k'
  },/*
  {
    id: 3,
    name: "Alex",
    gmail: "alex@gmail.com",
    card: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=500&auto=format&fit=crop",
    description: "Product Designer",
    likes: '3.4k',
    posts: 210,
    views: '42k'
  },
  {
    id: 4,
    name: "Jupiter",
    gmail: "jupiter@gmail.com",
    card: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop",
    description: "Content Creator",
    likes: '5.1k',
    posts: 480,
    views: '67k'
  }*/
];


  return (
    <div className='app'>
      {/* <Card name="kartikey prakash" gamil="kartiket@gmail"/>
       */}
       {arr.map((elem)=>{
        return <Card user={elem}/>
       })}
      
    </div>
  )
}

export default App
