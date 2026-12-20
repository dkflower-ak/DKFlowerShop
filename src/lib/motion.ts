export const ease = [0.22, 1, 0.36, 1] as const;
export const fadeUp = { hidden:{opacity:0,y:24}, show:{opacity:1,y:0,transition:{duration:.7,ease}} };
export const stagger = { hidden:{opacity:0}, show:{opacity:1,transition:{staggerChildren:.12}} };
