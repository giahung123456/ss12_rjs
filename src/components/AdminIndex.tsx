import React, { Component } from 'react'
import Header from './Header'
import "../style/Adminndex.css"
import Menu from './Menu'
import Main from './Main'
import Footer from './Footer'
export default class AdminIndex extends Component {
  render() {
    return (
      
        <div className="admin-container">
     
        <Header />
      <div className="admin-content">
        <Menu />
        <Main />
      </div>
        <Footer />
    
    </div>  
     
    
      
     
    )
  }
}
