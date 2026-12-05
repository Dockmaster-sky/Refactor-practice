import React, { useEffect, useState } from 'react'
import otter from "../assets/otter logo.jpg"
import axios from 'axios'
// add in the functions needed to call the api here


function Nav({ callApi, keyWord, setKeyWord }) {
    

    function submitKey() {
        callApi()
        console.log("submitKey")
    }
    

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
                        <ul className="nav__links">
                            <li className="nav__link link__hover--effect home">Home</li>
                            <li className="nav__link link__hover--effect favorites no-cursor">Favorites</li>
                            <li className="nav__link link__hover--effect contact no-cursor">Donate</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </nav>
    <div className="search__bar--container">
        <h3 className="main__title">What movie are you in the mood for?</h3>
        <div className="search__bar">
            <input 
            type="text" 
            className="search__bar" 
            placeholder="key word..." 
            onChange={(event) => setKeyWord(event.target.value)}
            onKeyPress={(event) => {
                if (event.key === "Enter") {
                    submitKey()
                }
            }}
            />
            <button id="btn" type="submit" onClick={submitKey}><b>Search</b></button>
        </div>
    </div>
    </>
  )
}

export default Nav