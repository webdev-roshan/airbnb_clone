import Image from "next/image";
import FavoriteButton from "../FavoriteButton";

import { PropertyType } from "./PropertyList";

interface PropertyProps {
    property: PropertyType
}

const PropertyListItem: React.FC<PropertyProps> = ({
    property
}) => {

    return (
        <div
            className="cursor-pointer"
        >
            <div className="relative overflow-hidden aspect-square rounded-xl">
                <Image
                    src={property.image_url}
                    sizes="(max-width: 768px) 768px, (max-width: 1200px): 768px, 768px"
                    className="hover:scale-110 object-cover transition duration-300 h-full w-full"
                    alt="Beach house"
                    width={120}
                    height={120}
                />

                <FavoriteButton />
            </div>

            <div className="mt-2">
                <p className="text-lg font-bold">{property.title}</p>
            </div>

            <div className="mt-2">
                <p className="text-sm text-gray-500"><strong>${property.price_per_night}</strong> per night</p>
            </div>
        </div>
    )
}

export default PropertyListItem;