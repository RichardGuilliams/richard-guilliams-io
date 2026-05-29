import { Style, Image } from './ui';
import Append from '../methods/Append';

export default function BackgroundImage({ src }){
  const wrapperStyle = "absolute overflow-hidden";
  const imageStyle = "-z-2 object-fit";
  const overlayStyle = "absolute inset-0 -z-1 bg-[rgba(0,0,0,.65)]";

  return (
    <div className={wrapperStyle + Append.end(Style.Sizing)}>
      <Image
        src={src}
        alt="matrix"
        fill
        className={imageStyle}
      />

      <div className={overlayStyle}></div>
    </div>
  );
};
