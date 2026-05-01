const VideoSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      
      <video
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source
          src="/video/showreel.mp4" // apna video path yaha daalna
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* OPTIONAL OVERLAY (dark effect) */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* OPTIONAL TEXT */}
      <div className="absolute bottom-10 left-6 text-white">
        <h2 className="text-2xl md:text-4xl font-semibold">
          Showreel
        </h2>
      </div>

    </section>
  );
};

export default VideoSection;