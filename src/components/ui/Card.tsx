import React from "react";
import { cva, type VariantProps } from "class-variance-authority"



// eslint-disable-next-line react-refresh/only-export-components
export const cardVariants = cva("",{
        variants: {
            variant: {
                primary: "flex flex-col justify-between items-center bg-white p-4 rounded-xl border border-orange text-center text-lg h-full"
            }
        },
        defaultVariants: {
            variant: "primary"
        }
    }
)

interface CardProps extends VariantProps< typeof cardVariants>, 
    React.ComponentProps<"div"> {
        as?: keyof React.JSX.IntrinsicElements;
}

export default function Card({
    as="div",
    variant,
    className,
    children,
    ...props
}: CardProps) {
    return React.createElement(
        as,
        {
            className: cardVariants({ variant, className }),
            ...props
        },
        children
    )
}