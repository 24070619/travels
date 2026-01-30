import cssShowDownVideo from '../assets/videos/featuredVideo.mp4'

const FeaturedCard = () => {
  return (
    <div className="relative rounded-3xl overflow-hidden bg-black">
      <video
        src={cssShowDownVideo}
        muted
        loop
        autoPlay
        className="w-full h-[380px] md:h-[420px] object-cover"
      />

      <button className="absolute bottom-6 left-6 w-14 h-14 rounded-full bg-yellow-300 flex items-center justify-center">
        ▶
      </button>
    </div>
  );
};


export default FeaturedCard