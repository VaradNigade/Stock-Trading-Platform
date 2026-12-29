import React from 'react';

function Hero() {
    return ( 
        <section className='container-fluid' id='supportHero'>
            <div id='supportWrapper'>
                <h4 className='mb-0'>Support Portal</h4>
                <a href="" className='fs-5'>Track Tickets</a>
            </div>

            <div className='row' id='supportContent'>
                <div className='col-6 pe-5'>
                    <h1 className='fs-3 mb-4'>Search for an answer or browse help topics to create a ticket</h1>
                    <input type="text" placeholder='Eg. how do I activate F&O, Why is my order getting rejected...'/> <br />

                    <div className='mt-3 small'>
                        <a href="">Track account opening </a>
                        <a href="">Track segment activation </a>
                        <a href="">Intraday margins </a>
                        <a href="">Kite user manual </a>
                    </div>    
                </div>

                <div className='col-6 ps-5'>
                    <h1 className='fs-3 mb-3'>Featured</h1>
                    <ol className='small'>
                        <li><a href="">Current Takeovers and Delisting</a></li> <br />
                        <li><a href="">Latest Intraday leverages - MIS & CO</a></li>
                    </ol>                   
                </div>

            </div>
        </section>
     );
}

export default Hero;