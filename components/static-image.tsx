import React from "react";
import Image, { type ImageProps, type StaticImageData } from "next/image";

type StaticImageProps = Omit<ImageProps, "src" | "width" | "height" | "placeholder"> & {
    src: StaticImageData;
};

/**
 * next/image for imported files, trimmed for Server Components.
 *
 * Everything passed to next/image from the server is serialised into the HTML.
 * Handing it the whole import would inline a base64 blur placeholder per image
 * that nothing shows, and a fixed `sizes` such as "60px" would list all 13
 * configured widths where only the 1x and 2x ones can ever be picked.
 */
export default function StaticImage({ src, alt, sizes, ...props }: StaticImageProps) {
    const fixedWidth = Number(sizes?.match(/^(\d+)px$/)?.[1]) || undefined;
    const width = fixedWidth ?? src.width;

    return (
        <Image
            {...props}
            src={src.src}
            alt={alt}
            width={width}
            height={Math.round((width * src.height) / src.width)}
            sizes={fixedWidth ? undefined : sizes}
        />
    );
}
