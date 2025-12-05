import React from 'react'
import Profile from './profile'
import contact from '../data/Contact'
const ProfileList = () => {
    console.log(contact)
  return (
    <div>
        {contact.map((item)=> (
       < Profile key={item.id}person={item}/>
        ))
    }
        </div>
  )
}

export default ProfileList;