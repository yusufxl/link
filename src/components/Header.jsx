import React, { useState } from "react";
import './headerStyle.scss';
import { GrInstagram } from "react-icons/gr";
import { FaYoutube } from "react-icons/fa6";
import { RiTelegram2Line } from "react-icons/ri";
import { FiPhoneCall } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";

const linksData = [
    {
        label: "Instagram",
        muted: "@yusufchik.xl",
        url: "https://www.instagram.com/yusufchik.xl/",
        svg: <GrInstagram />
    },
    {
        label: "YouTube",
        muted: "channel / videos",
        url: "https://www.youtube.com/@yusufchik.xl",
        svg: <FaYoutube />
    },
    {
        label: "Telegram",
        muted: "@yusufchik_xl",
        url: "https://t.me/yusufchik_xl",
        svg: <RiTelegram2Line />
    },
    {
        label: "Phone",
        muted: "+998 93 095 84 17",
        url: "tel:+998930958417",
        svg: <FiPhoneCall />
    },
    {
        label: "Email",
        muted: "khaidarshikovy@gmail.com",
        url: "mailto:khaidarshikov@gmail.com",
        svg: <HiOutlineMail />
    },
];

export default function Header() {
    const [title, setTitle] = useState("Prince");
    const [subtitle, setSubtitle] = useState("Frontent developer • Contact me");
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(window.location.href).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1400);
        });
    };


    const handleLinkClick = (url) => {
        if (url.startsWith("tel:") || url.startsWith("mailto:")) {
            window.location.href = url;
        } else {
            window.open(url, "_blank");
        }
    };

    return (
        <div className="wrap">
            <div className="header">
                <div className="avatar">
                    <img src="image.png" alt="avatar" />
                </div>
                <div className="head-text">
                    <h1 id="title">{title}</h1>
                    <p className="bio" id="subtitle">{subtitle}</p>
                </div>
            </div>

            <div className="links">
                {linksData.map((link, idx) => (
                    <div key={idx} className="link-btn" onClick={() => handleLinkClick(link.url)}>
                        <span className="icon">{link.svg}</span>
                        <div className="meta">
                            <span>{link.label}</span>
                            <span className="muted">{link.muted}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="actions">
                <button className="small-btn" onClick={handleCopy}>{copied ? "Copied!" : "Copy profile link"}</button>
            </div>
        </div>
    );
}