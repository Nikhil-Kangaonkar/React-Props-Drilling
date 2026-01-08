import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = (props) => {    
  return (
    <div>
      <div className="card">
        <div className="top">
          <img src={props.logo} alt="" />
          <button className="save">Save <Bookmark size={20} /> </button>
        </div>
        <div className="hero">
          <p className="name">{props.company} <span>5 Days Ago</span></p>
          <h3 className="position">{props.position}</h3>
          <div className="description">
            <p className="desc1">{props.desc1}</p>
            <p className="desc2">{props.desc2}</p>
          </div>
        </div>
        <div className="bottom">
          <div>
            <h3 className="package">{props.package}</h3>
            <p className="location"> {props.location}</p>
          </div>
         <buttom className="apply">Apply Now</buttom>
        </div>
      </div>
    </div>
  )
}

export default Card
