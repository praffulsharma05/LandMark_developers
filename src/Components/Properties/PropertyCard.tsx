// import React from "react";
// import { Heart } from "lucide-react";
// import { Property } from "../../store/Properties/propertiesData";

// interface PropertyCardProps {
//   property: Property;
//   selected: boolean;
//   onToggle: (id: number) => void;
// }

// const PropertyCard: React.FC<PropertyCardProps> = ({
//   property,
//   selected,
//   onToggle,
// }) => {
//   return (
//     <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300  overflow-hidden flex flex-col">
//       {/* Image */}
//       <div className="relative h-52 overflow-hidden">
//         <img
//           src={property.image}
//           alt={property.title}
//           className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
//         />

//         {/* Price Badge */}
//         <div className="absolute bottom-3 left-3 bg-black/60 text-white px-3 py-1 rounded-lg text-sm">
//           {property.price}
//         </div>

//         {/* Wishlist Button */}
//         <button
//           onClick={() => onToggle(property.id)}
//           className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition ${
//             selected
//               ? "bg-red-500 text-white"
//               : "bg-white text-gray-600 hover:text-red-500"
//           }`}
//         >
//           <Heart
//             className={`w-5 h-5 transition-all duration-300 ${
//               selected
//                 ? "text-red-500 fill-red-500 scale-110"
//                 : "text-gray-600 fill-none hover:text-red-500"
//             }`}
//           />
//         </button>
//       </div>

//       {/* Content */}
//       <div className="p-5 flex flex-col flex-grow">
//         <h3 className="font-semibold text-lg text-gray-800 mb-1">
//           {property.title}
//         </h3>

//         <p className="text-gray-500 text-sm">{property.location}</p>

//         <button className="mt-auto bg-amber-600 hover:bg-amber-700 text-black py-2 rounded-lg mt-4">
//           ENQUIRE NOW
//         </button>
//       </div>
//     </div>
//   );
// };

// export default PropertyCard;

// import React from "react";
// import { Property } from "../../store/Properties/propertiesData";
// import { Heart } from "lucide-react";
// interface Props {
//   property: Property;
//   selected: boolean;
//   onToggle: (id: number) => void;
// }

// const PropertyCard: React.FC<Props> = ({ property, selected, onToggle }) => {
//   return (
//     <div className="group overflow-hidden rounded-2xl bg-white shadow hover:shadow-xl transition border">
//       <div className="relative h-64 overflow-hidden">
//         <img
//           src={property.image}
//           alt={property.title}
//           className="h-full w-full object-cover group-hover:scale-110 transition"
//         />
//         <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 text-xs rounded-full">
//           {property.tag}
//         </div>
//         {/* <button
//           onClick={() => onToggle(property.id)}
//           className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/30 backdrop-blur"
//         >
//           <span
//             className={`material-symbols-outlined ${
//               selected ? "text-red-500" : "text-white"
//             }`}
//           >
//             favorite
//           </span>
//         </button> */}

//         <button
//           onClick={() => onToggle(property.id)}
//           className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/30 backdrop-blur"
//         >
//           <Heart
//             className="w-6 h-6 transition-colors duration-300"
//             fill={selected ? "red" : "transparent"}
//             stroke={selected ? "red" : "white"}
//           />
//         </button>
//       </div>

//       <div className="p-6">
//         <div className="flex justify-between mb-2">
//           <h3 className="text-xl font-bold">{property.title}</h3>
//           <span className="text-primary font-bold">{property.price}</span>
//         </div>

//         <div className="text-gray-500 mb-4 flex items-center gap-1">
//           <span className="material-symbols-outlined text-sm">location_on</span>
//           {property.location}
//         </div>

//         <div className="flex justify-between border-t pt-4">
//           <div className="flex items-center gap-1">
//             <span className="material-symbols-outlined text-primary">bed</span>
//             {property.beds}
//           </div>

//           <div className="flex items-center gap-1">
//             <span className="material-symbols-outlined text-primary">
//               bathtub
//             </span>
//             {property.baths}
//           </div>

//           <div className="flex items-center gap-1">
//             <span className="material-symbols-outlined text-primary">
//               straighten
//             </span>
//             {property.area}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PropertyCard;

import React from "react";
import { Property } from "../../store/Properties/propertiesData";
import { Heart } from "lucide-react";

interface Props {
  property: Property;
  selected: boolean;
  onToggle: (id: number) => void;
}

const PropertyCard: React.FC<Props> = ({ property, selected, onToggle }) => {
  return (
    <div className="group overflow-hidden rounded-2xl bg-white shadow hover:shadow-xl transition border">
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="h-full w-full object-cover group-hover:scale-110 transition"
        />

        <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 text-xs rounded-full">
          {property.tag}
        </div>

        {/* Heart Button */}
        <button
          onClick={() => onToggle(property.id)}
          className={`absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur transition
            ${selected ? "bg-red-500" : "bg-white/30 hover:bg-white/50"}
          `}
        >
          <Heart
            className="w-6 h-6 transition"
            fill={selected ? "white" : "transparent"}
            stroke={selected ? "white" : "white"}
          />
        </button>
      </div>

      <div className="p-6">
        <div className="flex justify-between mb-2">
          <h3 className="text-xl font-bold">{property.title}</h3>
          <span className="text-primary font-bold">{property.price}</span>
        </div>

        <div className="text-gray-500 mb-4 flex items-center gap-1">
          <span className="material-symbols-outlined text-sm">location_on</span>
          {property.location}
        </div>

        <div className="flex justify-between border-t pt-4">
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-primary">bed</span>
            {property.beds}
          </div>

          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-primary">
              bathtub
            </span>
            {property.baths}
          </div>

          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-primary">
              straighten
            </span>
            {property.area}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
