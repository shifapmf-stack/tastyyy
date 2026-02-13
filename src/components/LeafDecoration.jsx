import React from 'react';

const LeafDecoration = ({ className, style }) => {
    return (
        <svg
            width="100"
            height="100"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`leaf-decoration ${className}`}
            style={style}
        >
            <path
                d="M50 0C50 0 20 20 20 50C20 80 50 100 50 100C50 100 80 80 80 50C80 20 50 0 50 0Z"
                fill="currentColor"
                opacity="0.2"
            />
            <path
                d="M50 0V100"
                stroke="currentColor"
                strokeWidth="2"
                opacity="0.4"
            />
            <path
                d="M50 20L70 40"
                stroke="currentColor"
                strokeWidth="2"
                opacity="0.4"
            />
            <path
                d="M50 40L30 60"
                stroke="currentColor"
                strokeWidth="2"
                opacity="0.4"
            />
            <path
                d="M50 60L70 80"
                stroke="currentColor"
                strokeWidth="2"
                opacity="0.4"
            />
        </svg>
    );
};

export default LeafDecoration;
