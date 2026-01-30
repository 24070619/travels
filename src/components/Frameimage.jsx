import frame from "../assets/images/frame.svg"
import logo from '../assets/images/logo.png'

const FrameImage = ({ src }) => {
  return (
    <div
      className="
        flex-shrink-0
        w-[180px] h-[240px]
        md:w-[220px] md:h-[280px]
        rounded-2xl p-2
        bg-[#9ad7ff]
        overflow-hidden
        relative
        -z-30
      "
    >
    <img src={frame} alt="" className="w-[100vh] h-100vh absolute -z-20 top-0   "/>
      <div className="w-full h-full rounded-xl overflow-hidden bg-white">
       
        <img
          src={src}
          alt=""
          className="w-full h-full object-cover z-10"
        />
      </div>    
    </div>
  );
};

export default FrameImage;
