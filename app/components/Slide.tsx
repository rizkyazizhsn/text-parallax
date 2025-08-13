import { MotionValue, useTransform, motion } from "motion/react";
import { Phrase } from "./Phrase";

type SlideProps = {
  text: string;
  left: string;
  src: string;
  direction?: "left" | "right";
  progress: MotionValue;
}

export const Slide = ({
  text,
  left,
  src,
  direction = "left",
  progress,
}: SlideProps) => {
  const directionStyle = direction == "left" ? -1 : 1;
  const translateX = useTransform(progress, [0, 1], [150 * directionStyle, -150 * directionStyle]);

  return (
    <motion.div style={{ x: translateX, left: left}} className="relative flex whitespace-nowrap">
      <Phrase text={text} src={src} />
      <Phrase text={text} src={src} />
      <Phrase text={text} src={src} />
    </motion.div>
  )
}