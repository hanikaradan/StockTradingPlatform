import React from 'react'
 
function LeftSection({imageURL,productName,productDescription,tryDemo,learnMore,googlePlay,appStore}) {
    return ( 
<div className='row mt-5  p-5'>
    <div className='col-5 p-5 '>
<img src={imageURL}/>
    </div>
    <div className='col-1'></div>
    <div className='col-5 mt-5 p-5'>
        <h1>{productName}</h1>
        <p>{productDescription}</p>
        <div className='mt-3 '>
        <a href={tryDemo}>Try Demo  <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
        &nbsp; &nbsp; &nbsp; &nbsp;
        <a href={learnMore}>Learn More <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
        </div>
        <div className=' mt-4'>
        <a href={googlePlay}><img src="media/images/googlePlayBadge.svg" alt="Googleplay badge"/></a>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <a href={appStore}><img src="media/images/appstoreBadge.svg" alt="AppStore badge"/></a>
        </div>
    </div>

</div>


         );
}

export default LeftSection;