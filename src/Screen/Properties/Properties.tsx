// import React, { useEffect, useState } from "react";
// import Cookies from "js-cookie";

// import {
//   Property,
//   propertiesData,
// } from "../../store/Properties/propertiesData";
// import PropertyCard from "../../Components/Properties/PropertyCard";

// const Properties = () => {
//   const [wishlist, setWishlist] = useState<number[]>([]);

//   useEffect(() => {
//     const saved = Cookies.get("wishlist");
//     if (saved) {
//       setWishlist(JSON.parse(saved));
//     }
//   }, []);

//   const toggleWishlist = (id: number) => {
//     let updated;

//     if (wishlist.includes(id)) {
//       updated = wishlist.filter((item) => item !== id);
//     } else {
//       updated = [...wishlist, id];
//     }

//     setWishlist(updated);
//     Cookies.set("wishlist", JSON.stringify(updated), { expires: 7 });
//   };

//   return (
//     <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen py-16">
//       {/* Container */}
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Heading */}
//         <h1 className="text-3xl font-bold text-gray-800 mt-15 text-center">
//           Featured Properties
//         </h1>

//         {/* Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-15  xl:grid-cols-4 gap-8">
//           {propertiesData.map((property) => {
//             const selected = wishlist.includes(property.id);

//             return (
//               <PropertyCard
//                 key={property.id}
//                 property={property}
//                 selected={selected}
//                 onToggle={toggleWishlist}
//               />
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Properties;
// import React, { useEffect, useState } from "react";
// import Cookies from "js-cookie";

// interface Property {
//   id: number;
//   title: string;
//   price: string;
//   location: string;
//   beds: number;
//   baths: number;
//   area: string;
//   image: string;
//   tag: string;
// }

// const propertyList: Property[] = [
//   {
//     id: 1,
//     title: "Azure Bay Villa",
//     price: "$1,250,000",
//     location: "Malibu, California",
//     beds: 4,
//     baths: 3,
//     area: "3,200 sqft",
//     tag: "FOR SALE",
//     image:
//       "https://lh3.googleusercontent.com/aida-public/AB6AXuC2ASbkM2Z5XfrmbA6bCMcT5P12r7DFw_4c5d_4Kn5PqUdWKgqSd831In0qO08DvCGYLBCZsaaac27nl8V4lQF4FPcGQEwZn-HiTGZ_9d6G8gtvzVQUm_TUap1eqT3ehYfjVCTBMXaB_u93RLaNSYnm8HnMbR_jxA0dCGSvvB2Kl_HFF3uwUdwPnfjpK5tCJ3brsnhu6d1KoOsmTAJNMnBEFtcIxok1-V8catRs4SchijbSC5q02jnmLpWWzQXE48ZSAVG2Qi_mFIY",
//   },
//   {
//     id: 2,
//     title: "The Pine Ridge",
//     price: "$4,500/mo",
//     location: "Aspen, Colorado",
//     beds: 3,
//     baths: 2,
//     area: "2,100 sqft",
//     tag: "FOR RENT",
//     image:
//       "https://lh3.googleusercontent.com/aida-public/AB6AXuAAebCCsuZi9rALNKxGSLk0B_wbPuh-jj-YL_sgx4C4xwVfwIODtilis1sKI2El3xr4V3IwpMYEQ4rnVuQuR0R1Iq-mMbtxMzBSL5CLRZ4CB015nM8T5j6vRRcBhbo2WYf6_GL99CbLqBTcJiCjxaGj2gt_-XWUCtpa1pDXfxXHYd3LGOhc6pKCSw_yu16Zg0jSdY66_Q9r4dDcPVB-tG_Cy_GhB5u4gxZYathTLockDerTPfEX50dYgtNL-rkx4MzSPmLHehFLR6w",
//   },
//   {
//     id: 3,
//     title: "Skyline Heights",
//     price: "$2,800,000",
//     location: "Manhattan, NY",
//     beds: 3,
//     baths: 3,
//     area: "2,850 sqft",
//     tag: "PREMIUM",
//     image:
//       "https://lh3.googleusercontent.com/aida-public/AB6AXuA8Bu7JfdLKxoU5nWGMvKWVk_7OQ7i_QPKDmcBGPefZYSoclgO939zoZlJyx9Eqne_0Mnc4N2HxQv28geheXtbF-YCrX5eFKkLzBiZ-jVY4Q_Tqz0Oam02bSXW4OXOfWbliqZ5xlRnTHMuPr7-dyJdLJj2T8vLie-wJQpm0tp99qsEg882_u77yxc4dPYl2P0-Mmvcynap4FyP6X0G7WPjdz-F6HL5y9XJ9JTOzmtylF7vE7RTjxkxxCG88Ct8bLtxn_bs5fPqNgB4",
//   },
// ];

// const Properties = () => {
//   const [wishlist, setWishlist] = useState<number[]>([]);

//   useEffect(() => {
//     const saved = Cookies.get("wishlist");
//     if (saved) {
//       setWishlist(JSON.parse(saved));
//     }
//   }, []);

//   const toggleWishlist = (id: number) => {
//     let updated;

//     if (wishlist.includes(id)) {
//       updated = wishlist.filter((item) => item !== id);
//     } else {
//       updated = [...wishlist, id];
//     }

//     setWishlist(updated);
//     Cookies.set("wishlist", JSON.stringify(updated), { expires: 7 });
//   };

//   return (
//     <div className="mx-auto max-w-7xl px-6 py-10">
//       <h1 className="text-4xl font-bold mb-10">Available Properties</h1>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//         {propertyList.map((property) => {
//           const isWishlisted = wishlist.includes(property.id);

//           return (
//             <div
//               key={property.id}
//               className="group overflow-hidden rounded-2xl bg-white shadow hover:shadow-xl transition border"
//             >
//               <div className="relative h-64 overflow-hidden">
//                 <img
//                   src={property.image}
//                   className="h-full w-full object-cover group-hover:scale-110 transition"
//                 />

//                 <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 text-xs rounded-full">
//                   {property.tag}
//                 </div>

//                 <button
//                   onClick={() => toggleWishlist(property.id)}
//                   className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/30 backdrop-blur"
//                 >
//                   <span
//                     className={`material-symbols-outlined ${
//                       isWishlisted ? "text-red-500" : "text-white"
//                     }`}
//                   >
//                     favorite
//                   </span>
//                 </button>
//               </div>

//               <div className="p-6">
//                 <div className="flex justify-between mb-2">
//                   <h3 className="text-xl font-bold">{property.title}</h3>
//                   <span className="text-primary font-bold">
//                     {property.price}
//                   </span>
//                 </div>

//                 <div className="text-gray-500 mb-4 flex items-center gap-1">
//                   <span className="material-symbols-outlined text-sm">
//                     location_on
//                   </span>
//                   {property.location}
//                 </div>

//                 <div className="flex justify-between border-t pt-4">
//                   <div className="flex items-center gap-1">
//                     <span className="material-symbols-outlined text-primary">
//                       bed
//                     </span>
//                     {property.beds}
//                   </div>

//                   <div className="flex items-center gap-1">
//                     <span className="material-symbols-outlined text-primary">
//                       bathtub
//                     </span>
//                     {property.baths}
//                   </div>

//                   <div className="flex items-center gap-1">
//                     <span className="material-symbols-outlined text-primary">
//                       straighten
//                     </span>
//                     {property.area}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default Properties;
import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";

import PropertyCard from "../../Components/Properties/PropertyCard";
import {
  propertiesData,
  Property,
} from "../../store/Properties/propertiesData";

const Properties = () => {
  const [wishlist, setWishlist] = useState<number[]>([]);

  useEffect(() => {
    const saved = Cookies.get("wishlist");
    if (saved) {
      setWishlist(JSON.parse(saved));
    }
  }, []);

  const toggleWishlist = (id: number) => {
    let updated;

    if (wishlist.includes(id)) {
      updated = wishlist.filter((item) => item !== id);
    } else {
      updated = [...wishlist, id];
    }

    setWishlist(updated);
    Cookies.set("wishlist", JSON.stringify(updated), { expires: 7 });
  };

  return (
    <div className="mx-auto max-w-7xl px-6 mt-10 py-10">
      <h1 className="text-4xl font-bold mb-10">Available Properties</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {propertiesData.map((property: Property) => {
          const selected = wishlist.includes(property.id);

          return (
            <PropertyCard
              key={property.id}
              property={property}
              selected={selected}
              onToggle={toggleWishlist}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Properties;
