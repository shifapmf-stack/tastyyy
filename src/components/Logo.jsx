import React from 'react';

const Logo = () => {
    return (
        <div className="app-logo-container">
            <svg
                width="100"
                height="100"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="app-logo"
            >
                {/* Bowl */}
                <path
                    d="M20 55C20 75 35 90 50 90C65 90 80 75 80 55H20Z"
                    fill="var(--leaf-green-primary)"
                    stroke="var(--leaf-green-dark)"
                    strokeWidth="3"
                />
                {/* Rim */}
                <path
                    d="M20 55H80"
                    stroke="var(--leaf-green-dark)"
                    strokeWidth="3"
                    strokeLinecap="round"
                />

                {/* Food Items / Steam */}
                <circle cx="40" cy="45" r="8" fill="#FFC107" stroke="var(--leaf-green-dark)" strokeWidth="2" />
                <circle cx="60" cy="40" r="10" fill="#FF5722" stroke="var(--leaf-green-dark)" strokeWidth="2" />
                <circle cx="50" cy="30" r="7" fill="#8BC34A" stroke="var(--leaf-green-dark)" strokeWidth="2" />

                {/* Leaf Garnish */}
                <path
                    d="M75 55C75 55 90 40 90 25C90 25 70 20 60 35"
                    fill="var(--leaf-green-dark)"
                    opacity="0.8"
                />
            </svg>
            <div className="logo-text">Tastyy</div>
        </div>
    );
};

export default Logo;
