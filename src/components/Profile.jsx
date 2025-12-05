import React from 'react'
import '../styles/Profile.css';


const Profile = (props) => {
    console.log(props.person.name)

    //object destructing
const{name,img,email,phone}=props.person


  return (
    <div className='main'>
      <h1>My Contacts</h1>

      <div className='profile-card'>
        <div>
          <h2>{name}</h2>

          <img 
            src={img} 
            alt="profile"
            className="profile-img"
          />
        </div>

        <div className='profile-info'>
          <p>{phone}</p>
          <p>{email}</p>
        </div>
      </div>
    </div>
  )
}

export default Profile;
