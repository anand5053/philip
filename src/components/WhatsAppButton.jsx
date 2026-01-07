import React, { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { MdOutlineArrowOutward } from "react-icons/md";
import AnimatedContent from '@/components/custom/fade_up'
import PopupContactForm from '@/components/PopupContactForm';
import { useLocation } from 'react-router-dom';

const WhatsAppButton = () => {
    const location = useLocation();
    const [showContactForm, setShowContactForm] = useState(false);
    const phoneNumber = '9380743824'; // Replace with your WhatsApp number
    const defaultMessage = "Hello Philips Piano Academy,I would appreciate more information regarding your piano classes and trial sessions.";
    const encodedMessage = encodeURIComponent(defaultMessage);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Don't show on splash screen
    if (location.pathname === '/') {
        return null;
    }

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <div className="relative group">
                {/* Pulse effect */}
                <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-25"></div>

                {/* WhatsApp button */}
                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative flex items-center justify-center 
                        text-white p-3 rounded-[25px] shadow-lg 
                        border-2 border-green-200
                        transition-all duration-300 hover:scale-110"
                >
                    <FaWhatsapp className="text-green-200 w-9 h-9" />
                </a>

                {/* Tooltip */}
                <AnimatedContent
                    distance={150}
                    direction="vertical"
                    reverse={false}
                    duration={1.2}
                    ease="bounce.out"
                    initialOpacity={0.2}
                    animateOpacity
                    scale={1.1}
                    threshold={0.2}
                    delay={0.3}
                >
                    {/* <div className="absolute bottom-full right-20 -top-16 mb-4 hidden md:block">
                        <button
                            onClick={() => setShowContactForm(true)}
                            className="relative overflow-hidden border-2 border-white text-white font-medium py-4 px-5 rounded-[10px] text-lg transition-all duration-300 group min-w-[190px] max-w-[300px] backdrop-blur-md bg-transparent"                        >
                            <span className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-gray-100 rounded-full scale-0 group-hover:scale-[12] transition-transform duration-500 ease-out"></span>
                            <span className="relative z-10 flex items-center justify-center gap-6 transition-colors duration-300 group-hover:text-black">
                                <span className="text-[14px]">Contact us</span>
                                <MdOutlineArrowOutward className="text-black text-3xl bg-gray-100 rounded-full p-1 h-8 w-8 transition-colors duration-300 group-hover:bg-transparent group-hover:text-black" />
                            </span>
                        </button>
                    </div> */}

                </AnimatedContent>
            </div>

            {/* Popup Contact Form Modal */}
            {showContactForm && (
                <PopupContactForm
                    programName="General Inquiry"
                    onClose={() => setShowContactForm(false)}
                />
            )}
        </div>
    );
};

export default WhatsAppButton;