import React from 'react'


function Pricing() {
    return (  
      <div className='conatainer mt-5 p-5'>
        <div className='row p-5'>
            <div className='col-4'>
        <h1 className='fs-2'>Unbeatable Pricing</h1>  
        <p>We pioneered the concept of discount broking and price transparency
           in India. Flat fees and no hidden charges.
        </p>
        <a href="" style={{ textDecoration: "none" }}>
            See Pricing{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
        </a>      
        </div>
        <div className='col-2'>
        </div>

        <div className='col-6 mb-5'>
          <div className='row text-center'>
                <div className='col border p-4 '>
                <h1 className='fs-2 mb-3'><i className="fa fa-inr" aria-hidden="true"></i>0</h1> 
                 <p>
                Free equity delivery and
                <br />
                direct mutual funds
              </p>  
                </div>
                <div className='col border p-4'>
                       <h1 className='fs-2 mb-4'><i className="fa fa-inr" aria-hidden="true"></i>20</h1>   
                          <p>Intraday and F&O</p>
                </div>
            </div>

        </div>
        </div>
      </div>
    );
}

export default Pricing;