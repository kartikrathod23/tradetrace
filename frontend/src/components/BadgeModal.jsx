import React, { useRef, useState, useEffect } from "react";
import axios from "axios";
import html2canvas from "html2canvas";
import { saveAs } from "file-saver";
import { FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa";
import faucekLogo from "../assets/Faucek_Logo.png";
import tiles from "../assets/tiles4.jpeg";

const BadgeModal = ({ isOpen, onClose, userData }) => {
    const badgeRef = useRef();

    const downloadBadge = async () => {
        const badgeElement = badgeRef.current;
        if (!badgeElement) return;

        try {
            const clone = badgeElement.cloneNode(true);
            document.body.appendChild(clone);
            clone.style.position = "absolute";
            clone.style.top = "-1000000px";
            clone.style.width = "392px";
            clone.style.height = "520px";

            // Copy all computed styles to ensure exact rendering
            const computedStyle = window.getComputedStyle(badgeElement);
            const style = document.createElement('style');
            style.textContent = `
                .badge-container {
                    font-family: ${computedStyle.fontFamily};
                    background-image: ${computedStyle.backgroundImage};
                    background-blend-mode: ${computedStyle.backgroundBlendMode};
                    background-size: ${computedStyle.backgroundSize};
                    background-repeat: ${computedStyle.backgroundRepeat};
                    color: ${computedStyle.color};
                    width: 392px;
                    height: 520px;
                    border-radius: ${computedStyle.borderRadius};
                    position: relative;
                    overflow: hidden;
                    border: ${computedStyle.border};
                    padding: ${computedStyle.padding};
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                }
            `;
            clone.appendChild(style);

            const canvas = await html2canvas(clone, {
                useCORS: true,
                allowTaint: true,
                scale: 2,
                backgroundColor: null,
                scrollX: 0,
                scrollY: -window.scrollY,
                logging: false,
                onclone: (clonedDoc) => {
                    const clonedBadge = clonedDoc.querySelector('.badge-container');
                    if (clonedBadge) {
                        // Ensure all styles are properly applied
                        clonedBadge.style.transform = 'none';
                        clonedBadge.style.width = '392px';
                        clonedBadge.style.height = '520px';
                    }
                }
            });

            canvas.toBlob((blob) => {
                if (blob) {
                    saveAs(blob, `${userData.firstName}_${userData.lastName}_badge.png`);
                }
            });

            document.body.removeChild(clone);
        } catch (error) {
            console.error("Badge download failed:", error);
        }
    };

    if (!isOpen) return null;

    const fullName = `${userData.firstName} ${userData.lastName}`;
    const [officialEmail, setOfficialEmail] = useState(userData.email || "");
    const [empID, setEmpID] = useState(userData.employeeId || "FAC-EMP-001");
    const designation = userData.selectedRole;

    const profileImgUrl =
        typeof userData.profileImage === "string"
            ? userData.profileImage
            : userData.profileImage instanceof File
                ? URL.createObjectURL(userData.profileImage)
                : "";

    useEffect(() => {
        const generateOfficialEmail = async () => {
            if (!userData.firstName || !userData.lastName) return;

            try {
                const response = await axios.post("http://localhost:5000/api/generate-email", {
                    firstName: userData.firstName,
                    lastName: userData.lastName,
                });

                if (response.data.email) {
                    setOfficialEmail(response.data.email);
                    setEmpID(`FAC-EMP-${String(response.data.count + 1).padStart(3, '0')}`);
                }
            } catch (err) {
                console.error("Error generating email:", err);
            }
        };

        if (isOpen) {
            generateOfficialEmail();
        }
    }, [isOpen, userData.firstName, userData.lastName]);

    return (
        <div style={{ backgroundColor: "rgba(0, 0, 0, 0.8)" }} className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <div className="relative max-w-[420px] animate-slideUp">
                <button
                    onClick={onClose}
                    style={{ color: "#ffffff" }}
                    className="absolute top-0 z-10 right-2 text-3xl hover:scale-110 transition"
                >
                    &times;
                </button>

                <div
                    ref={badgeRef}
                    className="badge-container"
                >
                    {/* Top Section: Title and Logo */}
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', marginBottom: '-1.5rem' }}>
                        <div
                            style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                                backdropFilter: 'blur(24px)',
                                borderRadius: '1rem',
                                boxShadow: '0 10px 15px rgba(255, 255, 255, 0.5)',
                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                marginLeft: '16rem',
                                marginTop: '0rem',
                                width: '100px',
                                height: '40px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <img src={faucekLogo} alt="Logo" style={{ height: '40px', width: '100px', objectFit: 'contain', padding: '4px' }} />
                        </div>
                    </div>

                    {/* Main Info Section */}
                    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '1.5rem', marginTop: '0rem' }}>
                        {/* Photo and Employee ID */}
                        <div style={{height:'100%', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '120px' }}>
                            <div className="profile-image-container">
                                {profileImgUrl ? (
                                    <img src={profileImgUrl} alt="Profile" className="profile-image" />
                                ) : (
                                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa', fontSize: '0.9rem' }}>PHOTO</div>
                                )}
                            </div>
                            <div className="emp-id-container">
                                {empID}
                            </div>
                        </div>
                        
                        {/* Info Fields */}
                        <div className="flex flex-col gap-2 w-full min-w-0 truncate">
                            <div><span style={{ fontWeight: 'bold', color: '#fff' }}>Name</span><br /><span style={{ color: '#ddd' }}>{fullName}</span></div>
                            <div><span style={{ fontWeight: 'bold', color: '#fff' }}>Designation</span><br /><span style={{ color: '#ddd' }}>{designation}</span></div>
                            <div><span style={{ fontWeight: 'bold', color: '#fff' }}>Email</span><br /><span style={{ color: '#ddd' }}>{officialEmail}</span></div>
                            <div><span style={{ fontWeight: 'bold', color: '#fff' }}>Contact</span><br /><span style={{ color: '#ddd' }}>+91-9782040668</span></div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div style={{
                        borderTop: '0.3rem solid #fff',
                        marginTop: '0.1rem',
                        borderRadius: '1rem',
                        width: '100%',
                    }} />

                    {/* Company Info Section */}
                    <div style={{ fontSize: '1rem', color: '#fff', padding: '0rem', marginTop: '0.1rem' }}>
                        <div><span style={{ fontWeight: 'bold', color: '#fff' }}>Company Name : </span> <span style={{ color: '#ddd' }}>Faucek</span></div>
                        <div><span style={{ fontWeight: 'bold', color: '#fff' }}>Official Email : </span> <span style={{ color: '#ddd' }}>admin@faucek.com</span></div>
                        <div><span style={{ fontWeight: 'bold', color: '#fff' }}>Official Contact : </span> <span style={{ color: '#ddd' }}>+91-9782040668</span></div>
                        <div><span style={{ fontWeight: 'bold', color: '#fff' }}>Address : </span> <span style={{ color: '#ddd' }}>Second Floor, AF-6, Khatipura Rd, Shilp Colony, Jhotwara, Jaipur, Rajasthan 302012</span></div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                                <a href="https://faucek.com" style={{ color: '#fff', textDecoration: 'underline', fontWeight: 'bold', fontSize: '1rem' }}>www.faucek.com</a>
                                <span style={{ color: '#fff', fontSize: '1.1rem' }}>|</span>
                                <span className="social-icons">
                                    <FaLinkedin />
                                    <FaInstagram />
                                    <FaTwitter />
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <button
                    onClick={downloadBadge}
                    className="mt-4 w-full bg-[#fcd34d] hover:bg-[#fde68a] text-black font-bold py-2 px-4 rounded-lg shadow-md transition-all"
                >
                    Download Badge
                </button>

                <style jsx>{`
                    @keyframes slideUp {
                        from {
                            transform: translateY(60px);
                            opacity: 0;
                        }
                        to {
                            transform: translateY(0);
                            opacity: 1;
                        }
                    }
                    .animate-slideUp {
                        animation: slideUp 0.5s ease-out;
                    }
                `}</style>
            </div>
        </div>
    );
};

export default BadgeModal; 