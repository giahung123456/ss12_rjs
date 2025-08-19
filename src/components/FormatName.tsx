
import React, { Component } from 'react'



export default class FormatName extends Component {
  // Hàm formatName nhận vào user object


  render() {
  type User = {
    firstName: string
    lastName: string
}
    const user:User = {

    firstName: "Nguyễn Văn",

    lastName: "Nam",

  };
  const formatName=(user:User):string=>`${user.firstName} ${user.lastName}`
    return (
      <div>
        <h3>Ho va ten: {formatName(user)}</h3>
      </div>
    )
  }
}
