
import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { brandsData, hugData } from '../constants';
import logo from '/logo_white.webp'

const Navbar = ({setActiveBrand,setActiveCategory}) => {
  const [currentLang, setCurrentLang] = useState('EN');
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileActiveDropdown, setMobileActiveDropdown] = useState(null);

  const {t,i18n} = useTranslation();
  
  const navLinksKeys = ["about", "brands", "subsidiaries", "management", "career", "contact"];

  const brandsCategories =brandsData.brands_categories; 
  const hugCategories = hugData.hugCategories;

  const dropDownKeys = ["brands","management"]
  
  const languages = [
    { code: 'EN', name: 'English' },
    { code: 'FR', name: 'Français' },
  ];
  
  const submenuData = {
    about: [],
    brands: brandsCategories,
    subsidiaries: [],
    management: hugCategories,
    career: [],
    contact: []
  };
  
  const changeLanguage = (lang) => {
    // i18n.changeLanguage(currentLang.toLowerCase());
    setCurrentLang(lang);
    setIsLangOpen(false);
    setIsMobileMenuOpen(false)
  };
  
 
  
  const toggleMobileDropdown = (key) => {
    setMobileActiveDropdown(mobileActiveDropdown === key ? null : key);
  };

  useEffect(()=>{
    i18n.changeLanguage(currentLang.toLowerCase());
  },[currentLang])
  
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);
  
  return (
    <nav className="fixed w-full   max-w-7xl md:top-1 left-1/2 -translate-x-1/2  shadow-lg  z-50  bg-black backdrop-blur-3xl xl:rounded-sm">
      <div className="max-w-7xl  mx-auto px-4    ">
        <div className="flex justify-between items-center ">
          {/* Logo */}
          <a href='#home' className="shrink-0 flex items-center">
            <img src={logo} alt="logo" className='h-full w-32 object-cover relative left-[-30px]' />
          </a>
          
          
          {/* Mobile Menu Button */}
          <div className="flex ">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="py-2 rounded-md text-gray-400 hover:text-green-500 "
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div
        className={` transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-4 md:px-6 space-y-2 max-h-[calc(100vh-4rem)] overflow-y-auto">
          {navLinksKeys.map((key) => (
            <div key={key} className=" pb-2 group">
              {dropDownKeys.includes(key) ?
              
              <button
                onClick={() => toggleMobileDropdown(key)}
                className="flex items-center justify-between w-full px-3 py-2 text-white hover:text-green-500 hover:bg-gray- rounded-md capitalize"
                aria-haspopup="true"
                aria-expanded={mobileActiveDropdown === key}
              >
                {t(`nav.${key}.link`)}
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileActiveDropdown === key ? 'rotate-180' : ''
                  }`}
                />
              </button>
             :

             <a
                onClick={() => { setIsMobileMenuOpen(false); toggleMobileDropdown(key); }}
                className="flex items-center justify-between w-full px-3 py-2 text-white hover:text-green-500 hover:bg-gray- rounded-md capitalize"
                aria-haspopup="true"
                aria-expanded={mobileActiveDropdown === key}
                href={`#${key}`}
              >
                {t(`nav.${key}.link`)}
                
              </a>
             }

              <div className='h-[2px] w-0 group-hover:w-full  bg-linear-to-r from-blue-500 to-green-500 transition-all duration-400 ease-in-out'/>
              
              {/* Mobile Dropdown */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  mobileActiveDropdown === key ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pl-4 space-y-1">
                  {submenuData[key].map((item, idx) => (
                    <a
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        item === 'food & baverage'? item = "food__baverage" : item = item
                        key === 'brands'
                          ? setActiveBrand(item)
                          : setActiveCategory(item);
                      }}
                      key={idx}
                      href={key === "brands" ?  `#brands` : '#managements'}
                      className="block px-3 py-2 text-sm text-gray-400 hover:text-green-500  rounded-md"
                    >
                      { t(`nav.${key}.subLinks.${item}`)}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
          
          {/* Mobile Language Selector */}
          <div className="pt-2">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center justify-between w-full px-3 py-2 text-gray-500 hover:text-green-600 rounded-md"
              aria-haspopup="true"
              aria-expanded={isLangOpen}
            >
              <div className="flex items-center">
                <Globe className="w-5 h-5 mr-2" />
                Language: {currentLang}
              </div>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  isLangOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            
            {isLangOpen && (
              <div className="pl-4 mt-2 space-y-1">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className={`block w-full text-left px-3 py-2 text-sm rounded-md transition-colors duration-150 ${
                      currentLang === lang.code
                        ? ' text-green-500 font-medium'
                        : 'text-gray-600 hover:text-gray-200'
                    }`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;




