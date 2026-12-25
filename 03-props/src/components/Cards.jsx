import React from 'react'

const Cards = (props) => {
  return (
    <div>
      <div className="card">
        <img src={props.img}/>
        <h1>{props.username}, {props.age}</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus,
          qui!
        </p>
        <button>View Profile</button>
      </div>
    </div>
  );
}

export default Cards
