import { MotionTags, fadeUp, staggerContainer, useReducedMotion } from "./motionTokens";

export function Reveal({
  as = "div",
  className = "",
  delay = 0,
  y = 36,
  amount = 0.18,
  children,
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const Component = MotionTags[as] || MotionTags.div;

  return (
    <Component
      className={className}
      initial={reduceMotion ? undefined : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={reduceMotion ? undefined : { once: true, amount }}
      variants={reduceMotion ? undefined : fadeUp(delay, y)}
      {...props}
    >
      {children}
    </Component>
  );
}

export function Stagger({
  as = "div",
  className = "",
  children,
  stagger = 0.12,
  delayChildren = 0.08,
  amount = 0.12,
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const Component = MotionTags[as] || MotionTags.div;

  return (
    <Component
      className={className}
      initial={reduceMotion ? undefined : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={reduceMotion ? undefined : { once: true, amount }}
      variants={reduceMotion ? undefined : staggerContainer(stagger, delayChildren)}
      {...props}
    >
      {children}
    </Component>
  );
}
