import { Star } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

interface RatingProps {
  value: number;
  onChange: (value: number) => void;
}

export default function Rating({ value, onChange }: RatingProps) {
  const [hoverValue, setHoverValue] = useState<number>(0);

  return (
    <div className="flex gap-2">
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = (hoverValue || value) >= star;
        return (
          <motion.button
            key={star}
            type="button"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onMouseEnter={() => setHoverValue(star)}
            onMouseLeave={() => setHoverValue(0)}
            onClick={() => onChange(star)}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500 rounded-full"
          >
            <Star
              className={`w-8 h-8 transition-colors duration-200 ${
                isFilled
                  ? 'fill-fuchsia-400 text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.8)]'
                  : 'fill-transparent text-slate-500 hover:text-slate-400'
              }`}
            />
          </motion.button>
        );
      })}
    </div>
  );
}
