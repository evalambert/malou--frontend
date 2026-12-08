//src/layouts/About.jsx
import { useEffect, useRef, useState } from 'react';
import { useStore } from '@nanostores/react';
import {
    activeComponent,
    toggleComponent,
    heightAbout,
    heightActu,
} from '../../assets/scripts/lib/store.js';

export default function AboutComponent({ about, lang }) {
    const active = useStore(activeComponent);
    const aboutRef = useRef(null);
    const actuHeight = useStore(heightActu);
    const [isMobile, setIsMobile] = useState(false);
    //const [show, setShow] = useState(false);
    const bioText = typeof about.bio === 'string' ? about.bio : '';
    const firstSentenceMatch = bioText.match(/^.*?[.!?](?:\s|$)/);
    const firstSentence = firstSentenceMatch?.[0].trim() ?? '';
    const remainingBio = firstSentence
        ? bioText.slice(firstSentenceMatch[0].length).trimStart()
        : bioText;

    /* ----- FadeIn animation onEnter AboutPage ---- */
    /*  useEffect(() => {
        const timer = setTimeout(() => {
            setShow(true);
        }, 1000);

        return () => clearTimeout(timer);
    }, []); */

    useEffect(() => {
        console.log('[about] AboutComponent mounted (entrée page)');
    }, []);

    /* ------ Close ActuComponent onEnter AboutPage ------ */
    useEffect(() => {
        // On force la réinitialisation de activeComponent à 'about' à chaque fois que AboutPage est montée
        activeComponent.set('about');
    }, []); // Le tableau vide garantit que cet effet s'exécute seulement lors du montage de AboutPage

    /* ------actuHeight ------ */
    // Fonction pour recalculer la hauteur et vérifier la taille de l'écran
    const updateHeight = () => {
        if (aboutRef.current) {
            heightAbout.set(aboutRef.current.scrollHeight);
        }
    };

    // Mettre à jour la hauteur lors du montage et du resize
    useEffect(() => {
        updateHeight();
        window.addEventListener('resize', updateHeight);
        return () => window.removeEventListener('resize', updateHeight);
    }, []);

    /* ------ isMobile ------ */
    useEffect(() => {
        // Vérifie si window est accessible et met à jour isMobile
        const checkIsMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkIsMobile(); // Exécute au montage
        window.addEventListener('resize', checkIsMobile);

        return () => window.removeEventListener('resize', checkIsMobile);
    }, []);

    return (
        <section
            ref={aboutRef}
            className={`section--about absolute left-0 flex w-full flex-col gap-3 md:fixed md:right-0 ${
                active === 'about'
                    ? 'md:top-0 md:h-full'
                    : 'md:top-[calc(-100vh)] md:h-0'
            } overflow-hidden transition-all duration-500 ease-in-out max-md:duration-900 max-md:ease-[cubic-bezier(0.22,1,0.36,1)]`} /* ${show ? 'opacity-100' : 'opacity-0'} */
            style={
                isMobile
                    ? { top: active === 'about' ? '0px' : `${actuHeight}px` }
                    : {}
            }
        >
            <button
                className={`button-about mix-blend-target hidden rotate-[19deg] transition-opacity duration-300 md:fixed md:top-0 md:left-[270px] md:block md:rotate-[27.28deg] md:p-6 ${active === 'about' ? 'opacity-0' : 'opacity-100'}`}
                onClick={toggleComponent}
            >
                {lang === 'fr' ? 'à propos' : 'about'}
            </button>
            <div className='wrapper--bio flex md:order-2'>
                <div className='fake-nav hidden w-[170px] flex-none md:block'></div>
                <p style={{ color: 'black' }} className='bio'>
                    <span className='md:hidden'>
                        {lang === 'fr' ? 'malou raulin est une artiste textile basée à Bruxelles. ' : 'malou raulin is a textile artist based in Brussels. '}
                    </span>
                    {firstSentence && (
                        <span className='max-md:hidden'>
                            {firstSentence}{' '}
                        </span>
                    )}
                    {remainingBio}
                </p>
            </div>
            <div className='wrapper--email flex md:order-1'>
                <div className='fake-nav hidden h-[131px] w-[270px] flex-none md:block'></div>
                <div className='email mix-blend-target flex flex-1 items-center justify-center'>
                    <p className='rotate-[-16deg] px-4 py-9 md:rotate-[10.87deg] md:px-0 md:py-0'>
                        <a style={{ color: 'black' }} href={`mailto:${about.email}`}>{about.email}</a>
                    </p>
                </div>
            </div>
            <div className='wrappper--phone flex justify-end md:order-3 md:justify-start'>
                {/*  <p>{about.studio}, {about.city}</p> */}
                <p style={{ color: 'black' }} className='border-amber-600 rotate-[15.72deg] pt-[8px] pb-[24px] md:rotate-45 md:ps-[47px] md:pt-[31px]'>
                   {about.phone}
                </p>
            </div>
            <div className='wrapper--credits flex flex-1 flex-col items-center justify-end text-center md:order-4 md:items-end md:pe-20'>
                <div style={{ color: 'black' }} className='flex h-fit rotate-[-16deg] flex-col items-center justify-center pt-[5px] pb-[30px] md:px-4 md:py-12'>
                    <p style={{ color: 'black' }} >©{about.update}</p>
                    <p style={{ color: 'black' }} >
                        {lang === 'fr' ? (
                            <>
                                conception et <br />
                                développement <br />
                                <a href='https://greta-oto.xyz'>Greta oto</a>
                            </>
                        ) : (
                            <>
                                Design and <br />
                                development <br />
                                <a href='https://greta-oto.xyz'>Greta oto</a>
                            </>
                        )}
                    </p>
                </div>
            </div>
        </section>
    );
}


