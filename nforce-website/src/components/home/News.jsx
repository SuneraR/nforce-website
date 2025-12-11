import backgroundImage from "../../assets/NewsCoverImage.png";
import Title from "../Title";

function News({ title, subTitle, date, time, venue, message, image }) {
  return (
    <div
      className="mx-auto w-full  max-w-[1440px] px-[50px] inset-0 bg-cover bg-no-repeat font-bold"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      <Title Heading="Upcoming Events" />
      <div className="flex flex-wrap justify-center items-stretch gap-[80px] pb-[100px] pt-[50px]">
        <img
          src={`http://localhost:8080/${image}`}
          alt="Image1"
          className="h-[300px] w-[300px]"
        />
        <div className="w-[600px] bg-white border-2 border-[#a72b27] rounded-lg p-[30px] flex flex-col gap-3">
          <h1 className="lg:text-[20px] md:text-[18px] text-[15px] ">
            {title}
          </h1>
          <h2 className="lg:text-[16px] md:text-[15px] text-[12px] ">
            {subTitle}
          </h2>
          <div className="flex flex-col ">
            <p className="lg:text-[14px] md:text-[12px] text-[10px]">
              📅 Date: {date}{" "}
            </p>
            <p className="lg:text-[14px] md:text-[12px] text-[10px]">
              ⏰ Time: {time}
            </p>
            <p className="lg:text-[14px] md:text-[12px] text-[10px]">
              📍 Venue: {venue}
            </p>
          </div>
          <p className="lg:text-[18px] md:text-[15px] text-[12px]">{message}</p>
        </div>
      </div>
      <div className="flex justify-end">
        <button className="bg-[#cf3441] lg:text-[28px] md:text-[20px] sm:text-[18px] text-white font-bold px-[20px] py-[10px] my-3 w-[170px] h-[60px] rounded-[25px]">
          See more
        </button>
      </div>
    </div>
  );
}

export default News;
