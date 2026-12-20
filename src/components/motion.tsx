'use client';
import { motion, useReducedMotion } from 'framer-motion';
import type { ComponentProps } from 'react';
export function Reveal(props:ComponentProps<typeof motion.div>){const reduced=useReducedMotion();return <motion.div initial={reduced?false:{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{duration:.65,ease:[.22,1,.36,1]}} {...props}/>}
