//your home link is not working

import React, { useEffect, useState } from 'react'
import otter from "../assets/otter logo.jpg"
import axios from 'axios'
import { Link, Navigate } from 'react-router-dom'
// add in the functions needed to call the api here


function Nav({  }) {
    

    
    

  return (
    <>
       <nav>
        <div className="row">
            <div className="nav__bar">
                <div className="nav__logo">
                    <div className="nav__logo--wrapper">
                        <img src={otter} alt="" className="nav__logo" />
                    </div>
                    <p className="nav__logo--text"> Box Otter</p>
                </div>
                <div className="nav__links--container">
                    <div className="nav__links--wrapper">
                        <div className="nav__links">
                                <Link to="/" className="nav__link link__hover--effect home">
                                    Home
                                </Link>

                            <Link className="nav__link link__hover--effect favorites no-cursor">Favorites</Link>
                            <Link className="nav__link link__hover--effect contact no-cursor">Donate</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </nav>
   
    
    </>
  )
}

export default Nav