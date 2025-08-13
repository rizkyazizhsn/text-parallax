type PhraseProps = {
  text: string;
  src: string;
}

export const Phrase = ({
  text,
  src,
}: PhraseProps) => {
  return (
    <div className="px-5 flex items-center gap-5">
      <p className="text-7xl text-white font-serif">{text}</p>
      <span className="relative h-28 aspect-[4/2] rounded-full overflow-hidden">
        <img src={src} alt={text} className="object-cover object-center" />
      </span>
    </div>
  )
}