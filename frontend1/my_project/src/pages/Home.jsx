import React from "react";
import { useState } from "react";
import './Home.css';

export default function Home(){
    return{
        <>
        <section className='home'>
        <div className='left'>
        <h1>Good food,GoodMood</h1>
        <div className='search-container'>
        <input type='text' placeholder='Search for food....' className='search-bar'/> 
        <span  className='search-icon'>&#128269;</span>

                </div>
        </div>
        <div className='card-container'>
        <div className='card'>
        <img src='recipe-image.jpg' alt='Recipe' width="120px" height="120px"/>
        <div className='card-body'>
        <div className='title'>Pizza</div>
        <div classsName='price'>$12.99</div>
        <div className='information'>Delicious cheese pizza with crispy crust.</div>
        <button className='add-to-cart'>Add +</button>
        </div>     
           </div>
        </div>

        </section>  
        <div className='bg'>
        <svg xmlnsXlink="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path fill "#f3f4f6" d="M0,128L1440,320L1440,0L0,0Z"></path>
        </svg>
        </div>
        </>
    }
}