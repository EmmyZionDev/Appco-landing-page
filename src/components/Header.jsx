import React from 'react'
import styled from 'styled-components'
import { BiMenu } from "react-icons/bi";
const Header = () => {
  return (
    <div>
       <Header_holder >
        <Header_holder_wrapper>
          <div className='container'>
             <div className='header_logo_holder'> 
              <img src="https://preview.colorlib.com/theme/appco/assets/img/logo/logo.png" alt="" />
           </div>
             <ul>
              <li>Home</li>
              <li>Feature</li>
              <li>Services</li>
              <li>Pricing</li>
              <li>Pages</li>
              <li>Contact</li>
             </ul>
          </div>
          <nav className='manu'>
              <div>
                <p>MENU</p>
                <BiMenu className='icon'/>
              </div>
          </nav>
        </Header_holder_wrapper>
        </Header_holder> 

    </div>
  )
}

export default Header
export const Header_holder = styled.div `
    width: 100%;
    height: 13vh;
    background-color: #F4FEFF;
    display: flex;
    justify-content: center;
    position: fixed;

 `;
export const Header_holder_wrapper = styled.div `
.manu{
  display: none;
  background-color: gray ;
  width: 100vw;
  height: 8vh;
  justify-content: end;
  padding-right: 20px;
  align-items: center;
   div{
    display: flex;
    background-color:#2e2b2b;
    color: white;
    align-items: center;
    height: 50%;
    padding: 7px 15px 7px 15px;
    border-radius: 8px;
    cursor: pointer;
    .icon{
      font-size: 20px;
    }
    p{
      font-weight: bold;
    }
   }
}
   .container{
    width: 87vw;
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
   
    .header_logo_holder{
      width: 20%;
      img{
        cursor: pointer;
      }
    }
    ul{
      width: 60%;
       display: flex;
      justify-content: space-between;
       align-items: center;
      font-Family:  Poppins, sans-serif;
      li{
        font-Size:  19px;
        font-Style: normal;
        font-weight: 500;
       list-style: none;
       color: #8665AA;
       cursor: pointer;
       padding: 20px 20px;
       margin-bottom: 10px;
     
        border-bottom: 2px solid transparent;
       
        
      }
      li:hover{
          border-bottom: 2px solid;
          
        }
     
    }
  }

 @media screen and (max-width:480px) {
  .manu{
    display: flex;
    width: 100vw;
  }
         .container{
          width: 100%;
         height:70%;
         display: flex;
         position: relative;

          .header_logo_holder{
              img{
            cursor: pointer;
            position: absolute;
              left: 20px;
              top: 4px;
               }
              }
          ul{
           display: none;
         
         }
        
      } 
   
   } 
 
 `