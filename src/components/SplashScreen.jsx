import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '@/assets/images/logo/logo-main.png';
import FadeContent from '@/components/custom/fade';
import SplitText from '@/components/custom/Split';

const SplashScreen = () => {
    const navigate = useNavigate();
    const [textPhase, setTextPhase] = useState('fade-in'); // fade-in, fade-out, hidden
    const [logoPhase, setLogoPhase] = useState('hidden'); // hidden, fade-in, fade-out

    const handleAnimationComplete = () => {
        console.log('All letters have animated!');
    };

    useEffect(() => {
        // Text animation sequence
        const textFadeOutTimer = setTimeout(() => {
            setTextPhase('fade-out');
        }, 2500);

        // Logo animation sequence
        const showLogoTimer = setTimeout(() => {
            setTextPhase('hidden');
            setLogoPhase('fade-in');
        }, 3300);

        const logoFadeOutTimer = setTimeout(() => {
            setLogoPhase('fade-out');
        }, 5500);

        // Navigation
        const redirectTimer = setTimeout(() => {
            navigate('/home');
        }, 6000);

        return () => {
            clearTimeout(textFadeOutTimer);
            clearTimeout(showLogoTimer);
            clearTimeout(logoFadeOutTimer);
            clearTimeout(redirectTimer);
        };
    }, [navigate]);

    return (
        <div className="min-h-screen bg-black flex items-center justify-center animate-container-fade-in">
            {textPhase !== 'hidden' && (
                <div className={`text-center ${textPhase === 'fade-in' ? 'animate-text-fade-in' :
                    textPhase === 'fade-out' ? 'animate-text-fade-out' : ''
                    }`}>
                    <SplitText
                        text="Excellence. Uncompromised"
                        className="text-2xl md:text-5xl font-medium text-center text-green-200 text-"
                        delay={50}
                        duration={0.9}
                        ease="power3.out"
                        splitType="chars"
                        from={{ opacity: 0, y: 40 }}
                        to={{ opacity: 1, y: 0 }}
                        threshold={0.1}
                        rootMargin="-100px"
                        textAlign="center"
                        onLetterAnimationComplete={handleAnimationComplete}
                    />
                    {/* <h1 className="text-white text-4xl font-thin tracking-[0.3em] uppercase">
                        Excellence
                    </h1>
                    <h2 className="text-white text-xl font-light tracking-[0.2em] mt-2">
                        Uncompromised
                    </h2> */}
                </div>
            )}
            {logoPhase !== 'hidden' && (
                <FadeContent show={logoPhase === 'fade-in'}>
                    <img
                        src={logo}
                        alt="Philips Piano Logo"
                        className="w-30 h-auto"
                    />
                </FadeContent>
            )}
        </div>
    );
};

export default SplashScreen;
