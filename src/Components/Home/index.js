import {Component} from "react" 
import "./index.css"
import { FaInfoCircle } from "react-icons/fa";




class Home extends Component{ 
  state={showInfo:false}
  
    

    mobileViewNav=()=>{
      
        return(
        <ul className="nav-items">
        <li><img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756563297/Vector_lgznuk.svg" alt="nav-icon" /></li>
        <li><img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756563390/Link_SVG_zegjz4.png" alt="logo" /> </li>
        <div className="nav-items items-alignment">
        <li><img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756563934/Link_SVG_cji0kt.png" alt="profile-pic" /></li>
        <li><img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756564211/Link_SVG_hysipb.png" alt="search"/></li>
        <li><img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756564326/Link_qzmahy.png" alt="cart" className="cart" /></li>
        </div>
        </ul>
        )
    } 

    desktopViewNav=()=>{
        return(
        <ul className="nav-items">
        <li>
          <a href="#manuka" className="manuka-link">
            WHICH MANUKA IS FOR ME?
          </a>
          </li>  
        <li><a href="#shop">Shop</a></li>
        <li><a href="#explore">Explore</a></li>  
        <li><img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756563390/Link_SVG_zegjz4.png" alt="logo" /> </li>
        <li><a href="#about">About</a></li>
        <li><a href="#reward">Reward</a></li> 
        <li><a href="#contact">Contact</a></li> 
        <div className="nav-items items-alignment">
        <li><img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756563934/Link_SVG_cji0kt.png" alt="profile-pic" /></li>
        <li><img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756564211/Link_SVG_hysipb.png" alt="search"/></li>
        <li><img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756564326/Link_qzmahy.png" alt="cart" className="cart" /></li>
        </div>
        </ul>
        )

    }
        

     onClickInfo=()=>{
      this.setState(prevState=>({showInfo:!prevState.showInfo}))
     }
      render(){
          const {showInfo} = this.state
          return(
            <div className="bg-container">
              <nav className="nav-container">
               <div className="mobile-navbar">{this.mobileViewNav()} </div>
               <div className="desktop-navbar">{this.desktopViewNav()}</div>
               </nav> 
                <div className="honey-container">
                 <div>
                <div className="honey-bottle-container">

                <img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756631789/Button_-_Previous_slide_SVG_oxc1n1.png"  className="side-bar" alt="left-bar" />
                <img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756628971/22_noip8h.png" alt="manuka-honey"  className="honey"/>
                <img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756631844/Button_-_Next_slide_SVG_g4ywwj.png"  className="side-bar" alt="right-bar"/>
                 
                 </div>
                 <img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756645991/List_ogdvix.png" alt="pics" />
                 </div> 
                 <div className="mt-5">
                  
                 <h1 >Manuka Honey <br/>UMF <span className="span-styling">24+</span> <br/>MGO <span className="span-styling">1122+</span></h1>
                 <div>
                 <button className="info-btn" onClick={this.onClickInfo}>
                   <FaInfoCircle className="info-icon" />
                    <span>What is UMF and MGO?</span>
                     </button>
                 </div> 
                 {showInfo && <img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756638693/Frame_1484578454_wywskj.png" alt="info" width="100%" />}
                   
                  <div className="ratings-container mt-3">
                    <p className="">The optimiser</p>
                    <img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756644314/Link_lvzub1.png" alt="rating" className="rating"/>
                  </div>
                  
                  <p className="text">For those times in life when quality comes first. This pure UMF™ 24+ Manuka
                      Honey is powerfully active, sourced from wild and rugged locations around
                      Aotearoa New Zealand and great for almost all uses. It has a full, delicious
                      flavour and your body will love you for it.</p>
                  <img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756646621/variant-selects_Fieldset_khspua.png" alt="honeys" />
                     
                                    
                  <img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756646866/Background_it2kql.png" alt="subscription"/>                   
                  <img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756647066/Frame_1484578587_qwglm8.png" alt="bundle"/>                   
                  <img src="https://res.cloudinary.com/dpj5lzzyz/image/upload/v1756647413/Group_206_hjumkl.png" alt="footer"/>                   
                   
  
                   </div>                   
                 </div>                   
            </div>

        )
    }
   
}


export default Home