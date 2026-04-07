import { motion } from 'framer-motion';

export const FadeIn = ({ children, delay = 0, as: Component = motion.div, ...props }) => (
  <Component
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    {...props}
  >
    {children}
  </Component>
);

export const ScaleIn = ({ children, delay = 0, as: Component = motion.div, ...props }) => (
  <Component
    initial={{ scale: 0.9, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 0.4, delay }}
    {...props}
  >
    {children}
  </Component>
);

export const SlideIn = ({ children, direction = 'left', delay = 0, as: Component = motion.div, ...props }) => (
  <Component
    initial={{ x: direction === 'left' ? -50 : 50, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ duration: 0.5, delay }}
    {...props}
  >
    {children}
  </Component>
);
