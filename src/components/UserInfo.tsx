import React, { Component } from "react";
import "../style/ColorBox.css"
export default class UserInfo extends Component {
  render() {
    
    const user = {
      fullName: "Nguyễn Văn A",
      gender: "Nam",
      birth: "06/03/2024",
      email: "nva@gmail.com",
      address: "Thanh Xuân, Hà Nội",
    };

    return (
      <div>
        <h2>Thông tin cá nhân</h2>
        <ul>
          <li><b>Họ và tên:</b> {user.fullName}</li>
          <li><b>Giới tính:</b> {user.gender}</li>
          <li><b>Ngày sinh:</b> {user.birth}</li>
          <li><b>Email:</b> {user.email}</li>
          <li><b>Địa chỉ:</b> {user.address}</li>
        </ul>
      </div>
    );
  }
}
