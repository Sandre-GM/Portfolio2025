
import React from 'react';

interface ModalColorPaletteProps {
    palette: string[];
}

const ModalColorPalette: React.FC<ModalColorPaletteProps> = ({ palette }) => (
    <div className="flex flex-wrap gap-4">
        {palette.map((color, index) => (
            <div key={index} className="flex flex-col items-center text-center">
                <div
                    className="w-16 h-16 rounded-full shadow-inner border border-neutral-200"
                    style={{ backgroundColor: color }}
                    aria-label={`Color swatch ${color}`}
                />
                <span className="text-xs text-neutral-600 mt-2 break-all">{color}</span>
            </div>
        ))}
    </div>
);

export default ModalColorPalette;