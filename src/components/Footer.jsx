import React from 'react'
import otter from "../assets/otter logo.jpg"

function Footer() {
  return (
    <>
       <section className="footer">
            <div className="footer__logo--wrapper">
                <img src={otter} alt="" className="footer__logo" />
            </div>
            <p className="footer__text">Copyright &copy 2026 Box Otter LLC</p>
        </section>
    </>
  )
}

export default Footer