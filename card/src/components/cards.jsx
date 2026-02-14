import React from 'react'

const cards = (props) => {
  return (
    <div className="child">
        <div className="top">
          <div className="left">
            <h2>available</h2>
          </div>
          <div className="right">
            <h2>{props.salary}</h2>
          </div>
        </div>
        <div className="center">
          <div className="class1">
            <img src={props.profilephoto} alt="img" />
          </div>
          <div className="class2">
            <h2>{props.fullname}</h2>
            <h3>{props.role}</h3>
          </div>
          <div className="class3">
              <h3>{props.skill1}</h3>
              <h3>{props.skill2}</h3>
              <h3>{props.skill3}</h3>
          </div>
          <div className="class4">
              <h4>{props.description}</h4>
          </div>
        </div>
        <div className="bottom">
          <button>View Profile</button>
        </div>
      </div>
  )
}

export default cards