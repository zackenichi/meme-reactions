import PropertyStatusBadge from '@/components/property-status';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { getPropertyById } from '@/data/properties';
import { BathIcon, BedIcon } from 'lucide-react';
import Image from 'next/image';
import numeral from 'numeral';
import ReactMarkdown from 'react-markdown';
import BackButton from './back-button';
import imageUrlFormattter from '@/lib/imageUrlFormattter';

// caching
export const dynamic = 'force-static';

export default async function Property({
  params,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params: Promise<any>;
}) {
  const paramsValue = await params;
  const property = await getPropertyById(paramsValue.propertyId);

  const addressLines = [
    property?.address1,
    property?.address2,
    property?.city,
    property?.postcode,
  ].filter((addressLine) => !!addressLine);

  if (!property) {
    return <div>Property not found</div>;
  }

  return (
    <div className="grid grid-cols-[1fr_500px]">
      <div>
        {!!property.images && (
          <Carousel className="w-full">
            <CarouselContent>
              {property.images.map((image, index) => (
                <CarouselItem key={image}>
                  <div className="relative h-[80vh] min-h-80">
                    <Image
                      src={imageUrlFormattter(image)}
                      alt={`Property image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {property.images.length > 1 && (
              <>
                <CarouselPrevious className="translate-x-24 size-12" />
                <CarouselNext className="-translate-x-24 size-12" />
              </>
            )}
          </Carousel>
        )}
        <div className="property-description max-w-3xl mx-auto py-10 px-4">
          <BackButton />
          <ReactMarkdown>{property.description}</ReactMarkdown>
        </div>
      </div>
      <div className="bg-sky-200 h-screen sticky top-0 grid place-items-center p-10">
        <div className="flex flex-col gap-10 w-full">
          <PropertyStatusBadge
            status={property.status}
            className="mr-auto text-base"
          />
          <h1 className="text-4xl font-semibold">
            {addressLines.map((addressLine, index) => (
              <div key={index}>
                {addressLine} {index < addressLines.length - 1 && ','}
              </div>
            ))}
          </h1>
          <h2 className="text-3xl font-light">
            {numeral(property.price).format('$ 0,0')}
          </h2>
          <div className="flex gap-10">
            <div className="flex gap-2">
              <BedIcon />
              <span>{property.bedrooms} Bedrooms</span>
            </div>
            <div className="flex gap-2">
              <BathIcon />
              <span>{property.bathrooms} Bathrooms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
