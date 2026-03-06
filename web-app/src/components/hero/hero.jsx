import React from 'react'
import './hero.css';
import rasm from '../../assets/IMAGE (1).svg';
import tel from '../../assets/IMAGE (2).svg';  

function hero() {
    return (
        <>
            <section className="hero">
                <div className='container'>
                    <div className="hero-content">
                        <div className='hero-left'>
                            <h1>Quality cleaning <br /> for your home</h1>
                            <p>Condimentum mauris sit cursus amet id non neque pharetra nulla ornare sed facilisis senectus dapibus nibh ultrices eget suscipit aliquet et nulla magna lacus penatibus.</p>
                            <div className="hero-btns">
                                <button className="btn-main">Get a free quote</button>
                                <div className="call-box">
                                    <div className="icon-circle">
                                        <img src={tel} alt="phone" />
                                    </div>
                                    <div className="call-text">
                                        <span className="call-label">CALL US NOW</span>
                                        <span className="phone-num">(414) 567 - 2109</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='hero-right'>
                            <img className='hero-right-bg' src={rasm} alt="Hero Image" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default hero