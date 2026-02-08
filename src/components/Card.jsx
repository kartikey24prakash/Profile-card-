import React from 'react'
import './card.css'

import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";


const Card = (props) => {

    console.log(props.user.name)
    return (
        <div>
            <div className="card">
                <img src={props.user.card} alt="" />
                <div className="container">
                    <div className="line">
                    </div>
                    <div className="tri">
                    </div>
                </div>
                <div className="profile">
                    <p className='name'>{props.user.name}</p>
                    <p className='gmail'><i class="ri-links-line"></i>{props.user.gmail}</p>
                    <p className='description'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, similique.</p>
                    <div className="stats">
                        <div className="stat">
                            <p>{props.user.likes}</p>
                            <span>Likes</span>
                        </div>
                        <div className="stat">
                            <p>{props.user.posts}</p>
                            <span>Posts</span>

                        </div>
                        <div className="stat">
                            <p>{props.user.views}</p>
                            <span>Views</span>
                        </div>
                    </div>
                    <div className="socials">
                        <FaInstagram className="social" />
                        <FaXTwitter className="social" />
                        <FaWhatsapp className="social" />
                    </div>
                </div>
                <div className="dp">
                    <img src={props.user.card} alt="" />

                </div>




            </div>

        </div>
    )
}

export default Card
