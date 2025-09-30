import React from 'react';

// --- Type Definitions for props ---
interface LocationDetailProps {
    region: string;
    address: string[];
    country: string;
    zip: string;
    phone: string;
}

// --- SVG Icons ---
const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);

const XIcon = () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const FacebookIcon = () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
    </svg>
);

const LinkedInIcon = () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
    </svg>
);


// --- Reusable Sub-components ---
const LocationDetail: React.FC<LocationDetailProps> = ({ region, address, country, zip, phone }) => (
    <div className="py-8">
        <h3 className="text-white font-bold tracking-wider mb-4">{region}</h3>
        <p className="text-gray-400">
            {address.map((line, index) => <span key={index}>{line}<br /></span>)}
            <strong>{country}</strong> – {zip}
        </p>
        <div className="flex items-center mt-6 text-gray-300">
            <PhoneIcon />
            <span>{phone}</span>
        </div>
    </div>
);

// --- Main Footer Component ---
export const Footer: React.FC = () => {
    return (
        <footer className="bg-[#333333] text-gray-300" style={{ fontFamily: "'Inter', sans-serif" }}>
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Top Section: Logo and Socials */}
                <div className="flex justify-between items-center py-6 border-b border-gray-600">
                    <div className="flex items-center">
                        {/* Placeholder for Logo */}
                        <svg className="h-12 w-auto" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path d="M50 0L100 50L50 100L0 50L50 0Z" fill="#84CC16"/>
                           <text x="10" y="70" fontFamily="Arial" fontSize="12" fill="white" className="font-bold">CANOPUS</text>
                        </svg>
                    </div>
                    <div className="flex items-center space-x-6 text-gray-400">
                        <a href="#" className="hover:text-white transition-colors"><XIcon /></a>
                        <a href="#" className="hover:text-white transition-colors"><FacebookIcon /></a>
                        <a href="#" className="hover:text-white transition-colors"><LinkedInIcon /></a>
                    </div>
                </div>

                {/* Middle Section: Locations */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 divide-y md:divide-y-0 md:divide-x-0 border-b border-gray-600">
                    <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-12">
                        <div className="border-b md:border-b-0 md:border-r border-gray-600 pr-6">
                            <LocationDetail
                                region="NORTH AMERICA"
                                address={["87 Teal Crest Cir Brampton"]}
                                country="CANADA"
                                zip="L6X2Z3"
                                phone="+1 647-700-7748"
                            />
                        </div>
                        <div className="border-b md:border-b-0 md:pl-6">
                             <LocationDetail
                                region="INDIA"
                                address={["203, 2nd Floor, Princes' Business Skypark,", "A.B Road, opposite Orbit Mall, Indore,"]}
                                country="Madhya Pradesh"
                                zip="452010"
                                phone="+91 7777889140"
                            />
                        </div>
                    </div>
                     <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-12">
                        <div className="border-b md:border-b-0 md:border-r border-gray-600 pr-6">
                            <LocationDetail
                                region="SOUTH AMERICA"
                                address={["Belgica 1539 Independencia, Santiago"]}
                                country="CHILE"
                                zip="8380362"
                                phone="+569 98949360"
                            />
                        </div>
                         <div className="md:pl-6">
                            <LocationDetail
                                region="Chennai"
                                address={["Prince Infocity 1, 12th Floor, Kandanchavadi,", "OMR"]}
                                country="Chennai"
                                zip="600096"
                                phone="+91 7777889137"
                            />
                        </div>
                    </div>
                </div>


                {/* Bottom Section: Copyright */}
                <div className="flex flex-col sm:flex-row justify-between items-center py-6 text-sm">
                    <p className="text-gray-400 mb-4 sm:mb-0">
                        Copyright by <strong className="text-white">Canopus Infosystems Pvt. Ltd.</strong> | All rights reserved.
                    </p>
                    <div className="flex space-x-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
