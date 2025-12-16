import React from 'react'
import footer_logo from './assets/footer_logo.png';

function Footer() {
  return (
    <div className="footer">
        <h3 style={{textTransform: 'uppercase', opacity: '0.6'}}> get discount </h3>
        <h1 style={{margin: '20px 0'}}> Subscribe Your Newsletter </h1>
        <div class="input-group mb-3 news">
             <input type="text" class="form-control" placeholder="Recipient's username" aria-label="Recipient's username" aria-describedby="button-addon2"/>
             <button class="btn btn-outline-secondary" type="button" id="button-addon2"> Subscribe </button>
        </div>

        <div className='row text-start'> 
            <div className="col-5">
                <div className="footer-logo">
                    <img src={footer_logo} />
                </div>
                <p style={{textAlign: 'left', margin: '20px 0', opacity: '0.7'}}> Get discount
                    Subscribe to our Newsletter
                    Please inset your Email address
                    Group 213
                    wonderful serenity has taken possession of entire soul, like these sweet mornings of spring which I enjoy with my whole heart. wonderful serenity has takenwonderful serenity has taken possession of entire soul.</p>

                    <div className="brands">
                    <i class="fa-brands fa-facebook"></i>
                    <i class="fa-brands fa-twitter"></i>
                    <i class="fa-brands fa-instagram"></i>
                    </div>
          </div>
            <div className="col-3">
                <div className="category">
                    <h3> Categories </h3>
                    <a href=''> Vegetables </a>
                    <a href=''> Fruits </a>
                    <a href=''> Meat </a>
                    <a href=''> Canned Organic </a>
                    <a href=''> Organic </a>
                    <a href=''> Mashrooms </a>
                    <a href=''> Organic Juice </a>
                    <a href=''> Fresh Onion  </a>
                
                </div>
            </div>
            
            <div className="col-4">
            <h3> Contact </h3>
            <p> +123 4567 890 </p>
            <p> Patricia C. Amedee 41 Waldeck Grapevine Nashville, TX 76</p>
            <p> Info@yourdomain.com </p>
            </div>
        </div>
    </div>
  )
}

export default Footer
