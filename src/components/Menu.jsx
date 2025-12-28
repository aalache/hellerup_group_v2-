
import { ChevronDown, Languages, X, Home, Briefcase, Building2, Users, Rocket, Mail } from 'lucide-react'
import { useEffect, useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';

const Menu = ({ toggleNav, setToggleNav }) => {
    const [currentLang, setCurrentLang] = useState('en');
    const [openMenu, setOpenMenu] = useState(null);
    const [isLangOpen, setIsLangOpen] = useState(false);
    const navRef = useRef(null);

    const {t,i18n} = useTranslation();

    // Translation object
    const translations = {
        en: {
            about: "About",
            brands: "Brands",
            subsidiaries: "Subsidiaries",
            management: "Management",
            career: "Career",
            contact: "Contact"
        },
        fr: {
            about: "À propos",
            brands: "Marques",
            subsidiaries: "Filiales",
            management: "Direction",
            career: "Carrière",
            contact: "Contact"
        }
    };

    const icons = {
        about: Home,
        brands: Briefcase,
        subsidiaries: Building2,
        management: Users,
        career: Rocket,
        contact: Mail
    };

    const toggleMenu = (key) => {
        setOpenMenu(openMenu === key ? null : key);
    };

    const changeLanguage = (lang) => {
        setCurrentLang(lang);
        setIsLangOpen(false);
    }

    const navLinksKeys = ["about", "brands", "subsidiaries", "management", "career", "contact"];

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (navRef.current && !navRef.current.contains(event.target)) {
                setOpenMenu(null);
                setIsLangOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <>
            {/* Overlay */}
            <div 
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${
                    toggleNav ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                onClick={() => setToggleNav && setToggleNav(false)}
            />

            {/* Sidebar */}
            <div 
                ref={navRef}
                className={`fixed top-0 left-0 h-screen w-80 z-50 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 shadow-2xl flex flex-col transition-transform duration-500 ease-out ${
                    toggleNav === false ? '-translate-x-full' : 'translate-x-0'
                }`}
            >
                
                {/* Header with Logo and Close Button */}
                <div className='relative px-6 py-8 border-b border-gray-700/50'>
                    <div className='flex items-center justify-between mb-2'>
                        <div className='text-white font-bold text-3xl bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent'>
                            LOGO
                        </div>
                        <button 
                            className='text-gray-400 hover:text-white hover:rotate-90 transition-all duration-300 p-2 hover:bg-white/10 rounded-lg'
                            onClick={() => setToggleNav && setToggleNav(false)}
                        >
                            <X size={24} />
                        </button>
                    </div>
                    <p className='text-gray-400 text-sm'>Welcome back</p>
                </div>

                {/* Navbar Links */}
                <nav className="flex-1 flex flex-col gap-1 overflow-y-auto px-4 py-6 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
                    {navLinksKeys.map((key, index) => {
                        const Icon = icons[key];
                        return (
                            <div key={index} className="w-full">
                                {/* Main Link */}
                                <button
                                    onClick={() => toggleMenu(key)}
                                    className={`w-full px-4 py-3.5 flex items-center justify-between text-gray-300 font-medium hover:text-white rounded-xl transition-all duration-300 group ${
                                        openMenu === key 
                                            ? 'bg-linear-to-r from-green-500/20 to-emerald-500/20 text-white shadow-lg shadow-green-500/10' 
                                            : 'hover:bg-white/5'
                                    }`}
                                >
                                    <div className='flex items-center gap-3'>
                                        <Icon 
                                            size={20} 
                                            className={`transition-all duration-300 ${
                                                openMenu === key ? 'text-green-400' : 'text-gray-400 group-hover:text-green-400'
                                            }`}
                                        />
                                        <span className='text-sm'>{translations[currentLang][key]}</span>
                                    </div>
                                    <ChevronDown 
                                        size={18} 
                                        className={`transition-all duration-300 ${
                                            openMenu === key 
                                                ? 'rotate-180 text-green-400' 
                                                : 'rotate-0 text-gray-500 group-hover:text-green-400'
                                        }`} 
                                    />
                                </button>

                                {/* Dropdown */}
                                <div
                                    className={`overflow-hidden transition-all duration-500 ease-out ${
                                        openMenu === key 
                                            ? 'max-h-48 opacity-100 mt-1' 
                                            : 'max-h-0 opacity-0'
                                    }`}
                                >
                                    <div className='ml-4 pl-8 border-l-2 border-green-500/30 py-1'>
                                        <a 
                                            href="#" 
                                            className="block py-2.5 px-4 text-gray-400 text-sm hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200 hover:translate-x-1"
                                        >
                                            Option 1
                                        </a>
                                        <a 
                                            href="#" 
                                            className="block py-2.5 px-4 text-gray-400 text-sm hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200 hover:translate-x-1"
                                        >
                                            Option 2
                                        </a>
                                        <a 
                                            href="#" 
                                            className="block py-2.5 px-4 text-gray-400 text-sm hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200 hover:translate-x-1"
                                        >
                                            Option 3
                                        </a>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </nav>

                {/* Bottom Section with Language Selector */}
                <div className='px-4 py-6 border-t border-gray-700/50 bg-gradient-to-t from-gray-900 to-transparent'>
                    {/* Languages */}
                    <div className='relative'>
                        <button 
                            className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-300 ${
                                isLangOpen 
                                    ? 'bg-gradient-to-r from-red-500/20 to-blue-500/20 text-white shadow-lg' 
                                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                            }`}
                            onClick={() => setIsLangOpen(prev => !prev)}
                        >
                            <div className='flex items-center gap-3'>
                                <div className={`p-2 rounded-lg transition-all duration-300 ${
                                    isLangOpen ? 'bg-white/10' : 'bg-white/5'
                                }`}>
                                    <Languages size={18} className={isLangOpen ? 'text-green-400' : 'text-gray-400'} />
                                </div>
                                <div className='text-left'>
                                    <div className='text-xs text-gray-400'>Language</div>
                                    <div className='text-sm font-semibold'>{currentLang === 'en' ? 'English' : 'Français'}</div>
                                </div>
                            </div>
                            <ChevronDown 
                                size={18} 
                                className={`transition-transform duration-300 ${
                                    isLangOpen ? 'rotate-180 text-green-400' : 'text-gray-500'
                                }`} 
                            />
                        </button>

                        {/* Language Dropdown */}
                        <div 
                            className={`w-full mt-2 rounded-xl overflow-hidden bg-gray-800/95 backdrop-blur-lg shadow-xl border border-gray-700/50 transition-all duration-500 ease-out origin-top ${
                                isLangOpen 
                                    ? 'max-h-32 opacity-100 scale-100' 
                                    : 'max-h-0 opacity-0 scale-95'
                            }`}
                        >
                            <button 
                                className={`w-full px-4 py-3 text-left transition-all duration-200 flex items-center gap-3 ${
                                    currentLang === 'en' 
                                        ? 'bg-red-500/20 text-white' 
                                        : 'text-gray-300 hover:bg-red-500/10 hover:text-white'
                                }`}
                                onClick={() => changeLanguage("en")}
                            >
                                <div className='w-6 h-6 rounded bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-xs font-bold'>
                                    EN
                                </div>
                                <span className='text-sm font-medium'>English</span>
                            </button>
                            <button 
                                className={`w-full px-4 py-3 text-left transition-all duration-200 flex items-center gap-3 ${
                                    currentLang === 'fr' 
                                        ? 'bg-blue-500/20 text-white' 
                                        : 'text-gray-300 hover:bg-blue-500/10 hover:text-white'
                                }`}
                                onClick={() => changeLanguage("fr")}
                            >
                                <div className='w-6 h-6 rounded bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-xs font-bold'>
                                    FR
                                </div>
                                <span className='text-sm font-medium'>Français</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Menu;




// import {useState} from 'react'
// import { useTranslation } from 'react-i18next'
// import { CircleXIcon ,Languages, ChevronDown} from 'lucide-react'
// import {images,brandsData,hugData} from '../constants'

// const Menu = ({toggleNav, setToggleNav}) => {

//     const [isOpen,setIsOpen] = useState(false);

//     const {t, i18n} = useTranslation();

//     const brandsCategories =brandsData.brands_categories; 
//     const hugCategories = hugData.hugCategories;

//     const changeLanguage = (lang) => {
//         i18n.changeLanguage(lang);
//         setIsOpen((prev) => !prev);
//     }

//      // Translation keys
//      const navLinksKeys = ["about", "brands", "subsidiaries", "management", "career", "contact"];

//   return (
//     <>
//         {toggleNav && (

//             <div className='z-1000 bg-black/40  backdrop-blur-lg h-screen w-[70%] sm:w-[50%]  fixed inset-0 px-2 py-3 sm:px-3 sm:py-5 slide-in'>
                
//                 {/* <CircleXIcon size={28} className='hover:scale-105 justify-self-end text-red-700 hover:text-white transition-all duration-100 ease-in-out' onClick={() => setToggleNav(false)}/> */}
                
//                 <div className='flex flex-col gap-3'>
                    
//                     <div className='w-[160px] h-[55px] overflow-hidden '>
//                         <img src={images.logo} alt="logo" className='w-full h-full object-cover scale-150' />
//                     </div>

//                     <ul className="flex flex-col gap-3 px-5 pt-5">
//                         { navLinksKeys.map((key ,index) => (
//                             <a href={`#${key}`} key={`nav-link-${index}`} className='h-full group p-2  '>
//                                 <li  className='text-gray-200 text-sm font-base font-bold group-hover:text-green-500 transition-all duration-150 ease-in-out'>{t(`nav.${key}.link`)}</li>
//                                 <div className='w-0 group-hover:w-full h-[2px] bg-linear-to-r from-blue-500 to-green-600  relative top-2 transition-all duration-200 ease-in-out'/>
//                                 <div className='hidden group-hover:flex flex-col   w-full h-full pt-8 pb-3  absolute top-10 z-50 text-white'>
//                                     {key === "brands" && brandsCategories.map((item,index)=> (
//                                         <a href="" key={index} className='hover:font-semibold  py-2 hover:text-green-500 hover:tracking-wider transition-all duration-200'>{t(`nav.${key}.subLinks.${item}`)}</a>  
//                                     ))}

//                                     {key === "management" && hugCategories.map((item,index)=> (
//                                         <a href="" key={index} className='hover:font-semibold  py-2 hover:text-green-500 hover:tracking-wider transition-all duration-200'>{t(`nav.${key}.subLinks.${item}`)}</a>  
//                                     ))}

//                                 </div>
//                             </a>
//                         ))}
//                     </ul>

//                     {/* languages */}
//                     <div className='flex  px-5 pt-10'>
//                         <button className='pointer flex text-white gap-0.5' onClick={() => setIsOpen((prev) => !prev)}>
//                             <Languages size={25} />
//                             <span className='text-red-900 font-semibold'>{i18n.language.toUpperCase()}</span>
//                             <ChevronDown size={20}/>
//                         </button>

//                         {/* dropdown menu */}
//                         { isOpen && 
//                             <div className='relative righ-3 top-0 rounded-sm overflow-hidden gap-1 text-white bg-red-900 shadow-sm h-auto  flex items-center justify-between backdrop-blur-md '>
//                                 <button className='p-1 hover:bg-red-700 hover:text-white hover:font-bold transition-all ease-in duration-100' onClick={() => changeLanguage("en")}>
//                                     EN
//                                 </button>
//                                 <button className='p-1  hover:bg-blue-700 hover:text-white hover:font-bold transition-all ease-in duration-100' onClick={() => changeLanguage("fr")}>
//                                     FR
//                                 </button>
//                             </div>
//                         }
//                     </div>

//                 </div>
//             </div>
//         )}
//     </>
//   )
// }

// export default Menu


