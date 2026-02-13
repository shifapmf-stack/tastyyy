import React from 'react';

const ComplexitySelector = ({ onSelect }) => {
    const levels = [
        { id: 'easy', label: 'Easy', icon: '🥬', desc: 'Simple & Quick' },
        { id: 'medium', label: 'Medium', icon: '🍳', desc: 'Balanced Effort' },
        { id: 'hard', label: 'Hard', icon: '👨‍🍳', desc: 'Gourmet Challenge' },
    ];

    return (
        <div className="complexity-container">
            <h2>Select Complexity</h2>
            <div className="complexity-options">
                {levels.map((level) => (
                    <button
                        key={level.id}
                        className={`complexity-card ${level.id}`}
                        onClick={() => onSelect(level.id)}
                    >
                        <span className="complexity-icon">{level.icon}</span>
                        <span className="complexity-label">{level.label}</span>
                        <span className="complexity-desc">{level.desc}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ComplexitySelector;
