import React from 'react'

function RightSection({imageURL,productName,productDescription,learnMore,offset}) {
    return ( 
<div className="container mt-5">
 <div className='row '>
    <div className='col-5 p-5 left-section' style={{marginTop:offset}} >
 <h1>{productName}</h1>
 <p>{productDescription}</p>
        <a href={learnMore}>Learn More  <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
    </div>
   <div className='col-1'></div>
    <div className='col-5 text-center '>
        <img src={imageURL} alt="" />
    </div>
</div>
</div>
     );
}

export default RightSection;